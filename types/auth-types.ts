import type { ReactNode } from 'react';

/** What the browser sees after signing in; the tokens stay in httpOnly cookies. */
export type Session = { expires_in: number; is_new_user?: boolean };

export type Credentials = { email: string; password: string };

export type AuthShellProps = { title: string; subtitle: string; children: ReactNode };
