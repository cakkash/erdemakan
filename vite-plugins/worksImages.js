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

const desktopName = (n) => (n === 1 ? 'works-img.jpg' : `works-img-${n}.jpg`);
const mobileName = (n) => (n === 1 ? 'works-mobile-img.jpg' : `works-mobile-img-${n}.jpg`);

function scan(root) {
	const result = {};
	const warnings = [];
	for (const section of SECTIONS) {
		const dir = path.join(root, 'static', 'img', section);
		if (!fs.existsSync(dir)) continue;
		for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
			if (!entry.isDirectory()) continue;
			const folder = path.join(dir, entry.name);
			const found = [];
			for (let n = 1; n <= MAX_IMAGES; n++) {
				if (!fs.existsSync(path.join(folder, desktopName(n)))) continue;
				found.push(n);
				if (!fs.existsSync(path.join(folder, mobileName(n)))) {
					warnings.push(`${section}/${entry.name}: ${mobileName(n)} bulunamadı`);
				}
			}
			result[`/img/${section}/${entry.name}`] = found;
		}
	}
	return { result, warnings };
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
			const { result, warnings } = scan(root);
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
