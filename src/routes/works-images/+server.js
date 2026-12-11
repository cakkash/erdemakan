import { json } from '@sveltejs/kit';
import workImages from 'virtual:works-images';

// Teşhis sayfası: erdemakan.com/works-images
// Her work klasöründe hangi görsellerin bulunduğunu gösterir (1 = works-img.jpg, 2 = works-img-2.jpg ...).
export const GET = () => json(workImages, { headers: { 'cache-control': 'no-store' } });
