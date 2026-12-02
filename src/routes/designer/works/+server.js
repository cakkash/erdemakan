import { redirect } from '@sveltejs/kit';

// Eski /designer/works adresi artık Commissioned Works sayfasına gider.
export const GET = () => {
    throw redirect(308, '/designer/commissioned-works');
};
