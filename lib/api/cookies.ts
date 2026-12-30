/** httpOnly, so page scripts can never read the tokens. */
export const ACCESS_COOKIE = 'mesa_access';
export const REFRESH_COOKIE = 'mesa_refresh';
/** Readable and secret-free: says someone is signed in and changes with every new token pair. */
export const SESSION_COOKIE = 'mesa_session';
