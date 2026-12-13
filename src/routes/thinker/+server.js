import { redirect } from '@sveltejs/kit';

// /thinker artık sekmeli; ilk sekmeye (Philosophy & Practice) yönlenir.
export const GET = () => {
    throw redirect(308, '/thinker/philosophy-practice');
};
