// Live address is set in .env.production
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://compileracademy.github.io/CompilerAcademy').replace(/\/+$/, '');
export const SITE_NAME = 'Compiler Academy';
export const SITE_TITLE = 'Compiler Academy — Computer science, explained clearly';
export const SITE_DESCRIPTION = 'Clear, research-based guides to computer science and technology for curious readers everywhere.';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path}`;
export const DEFAULT_IMAGE = absoluteUrl('/og-default.png');
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');

// Images are generated files in public/ (path starts with "/"). No online images.
/** Full address, for social previews, schema, sitemap and feeds. */
export const imageUrl = (image: string) => absoluteUrl(image);
/** Address for an <img> on the page. */
export const photo = (image: string, ..._rest: [number?, number?]) => { void _rest; return `${BASE_PATH}${image}`; };
export const photoSet = (..._rest: [string, number[]]) => { void _rest; return undefined; };
