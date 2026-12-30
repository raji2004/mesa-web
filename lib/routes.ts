/** Signed out, the home feed, explore, recipes, cooks and the auth forms are open. */
export const isPublicPath = (pathname: string) =>
  /^\/(explore$|search$|sign-up$|log-in$|recipe\/|cook\/)/.test(pathname);
