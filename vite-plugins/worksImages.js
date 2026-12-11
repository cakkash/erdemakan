// Works görsellerini klasörden otomatik bulur.
//
// Kural (her work klasörü için, en fazla 5 görsel):
//   1. görsel -> works-img.jpg
//   2. görsel -> works-img-2.jpg
//   3. görsel -> works-img-3.jpg
//   4. görsel -> works-img-4.jpg
//   5. görsel -> works-img-5.jpg
// Klasörde hangileri varsa slider'da o görseller gösterilir; hiçbiri yoksa tek (boş) kutu kalır.
// Bileşenlerde şöyle kullanılır:  import workImages from 'virtual:works-images'
import fs from 'node:fs';
import path from 'node:path';

const VIRTUAL_ID = 'virtual:works-images';
const RESOLVED_ID = '\0' + VIRTUAL_ID;
const SECTIONS = ['commissioned-works', 'studio-works'];
const MAX_IMAGES = 5;

const stem = (n) => (n === 1 ? 'works-img' : `works-img-${n}`);
const mobileStem = (n) => (n === 1 ? 'works-mobile-img' : `works-mobile-img-${n}`);

// Gerçek bir dosya mı? (klasör, boş dosya veya yanlışlıkla klasör olarak oluşmuş "xxx.jpg" sayılmaz)
function isRealFile(file, issues) {
	if (!fs.existsSync(file)) return false;
	const stat = fs.statSync(file);
	if (stat.isDirectory()) {
		issues.push(`${path.basename(file)} bir KLASÖR, görsel dosyası değil (${file})`);
		return false;
	}
	return stat.isFile() && stat.size > 0;
}

function scan(root) {
	const result = {};
	const warnings = [];
	const info = [];
	for (const section of SECTIONS) {
		const dir = path.join(root, 'static', 'img', section);
		if (!fs.existsSync(dir)) continue;
		for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
			if (!entry.isDirectory()) continue;
			const folder = path.join(dir, entry.name);
			const label = `${section}/${entry.name}`;
			const found = [];
			for (let n = 1; n <= MAX_IMAGES; n++) {
				const issues = [];
				// jpg veya webp'den biri gerçek dosya olarak varsa görsel var sayılır
				const hasDesktop =
					isRealFile(path.join(folder, `${stem(n)}.jpg`), issues) ||
					isRealFile(path.join(folder, `${stem(n)}.webp`), issues);
				issues.forEach((i) => warnings.push(`${label}: ${i}`));
				if (!hasDesktop) continue;
				found.push(n);
				const mIssues = [];
				const hasMobile =
					isRealFile(path.join(folder, `${mobileStem(n)}.jpg`), mIssues) ||
					isRealFile(path.join(folder, `${mobileStem(n)}.webp`), mIssues);
				mIssues.forEach((i) => warnings.push(`${label}: ${i}`));
				if (!hasMobile) warnings.push(`${label}: ${mobileStem(n)}.jpg/.webp bulunamadı`);
			}
			// _2x / _3x varyantlarında klasör hatası var mı?
			for (const f of fs.readdirSync(folder, { withFileTypes: true })) {
				if (f.isDirectory() && /\.(jpg|jpeg|webp|png)$/i.test(f.name)) {
					const msg = `${label}: ${f.name} bir KLASÖR, görsel dosyası değil`;
					if (!warnings.includes(msg)) warnings.push(msg);
				}
			}
			result[`/img/${section}/${entry.name}`] = found;
			if (found.length) info.push(`${label}: ${found.length} görsel (${found.join(', ')})`);
		}
	}
	return { result, warnings, info };
}

export default function worksImages() {
	let root = process.cwd();
	return {
		name: 'works-images',
		configResolved(config) {
			root = config.root;
		},
		resolveId(id) {
			if (id === VIRTUAL_ID) return RESOLVED_ID;
		},
		load(id) {
			if (id !== RESOLVED_ID) return;
			const { result, warnings, info } = scan(root);
			for (const i of info) console.log(`[works-images] ${i}`);
			for (const w of warnings) this.warn(`[works-images] ${w}`);
			return `export default ${JSON.stringify(result)};`;
		},
		configureServer(server) {
			// geliştirme sırasında klasöre görsel eklenip silinirse sayfayı yenile
			const refresh = (file) => {
				if (!/[\\/]static[\\/]img[\\/](commissioned|studio)-works[\\/]/.test(file)) return;
				const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
				if (mod) server.moduleGraph.invalidateModule(mod);
				server.ws.send({ type: 'full-reload' });
			};
			server.watcher.on('add', refresh);
			server.watcher.on('unlink', refresh);
		}
	};
}
