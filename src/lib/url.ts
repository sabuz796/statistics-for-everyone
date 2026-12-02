// The site can live under a sub-path (a GitHub Pages project site is /<repo>/).
// Every internal link goes through url(), so setting BASE_PATH at build time is enough.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => BASE + path;
/** The current path without the base, for comparing against site paths. */
export const sitePath = (pathname: string) => (BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname) || '/';
