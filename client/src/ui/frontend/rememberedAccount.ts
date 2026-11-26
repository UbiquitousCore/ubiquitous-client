/**
 * The remembered sign-in, account name and password, kept in this browser
 * only; forgotten at once when turned off, and silently absent without storage.
 * Own choice: the password is kept as typed. This client signs in to the
 * player's own server, and retyping it every time was the complaint.
 */

/** The `localStorage` keys. Changing one forgets what it held. */
export const REMEMBERED_ACCOUNT_KEY = 'ubiquitousAccount';
export const REMEMBERED_PASSWORD_KEY = 'ubiquitousPassword';

export interface RememberedSignIn {
  account: string;
  password: string;
}

/** What is remembered, or null; a name kept without a password comes back with an empty one. */
export function rememberedSignIn(): RememberedSignIn | null {
  try {
    const account = globalThis.localStorage?.getItem(REMEMBERED_ACCOUNT_KEY);
    if (!account) return null;
    return { account, password: globalThis.localStorage?.getItem(REMEMBERED_PASSWORD_KEY) ?? '' };
  } catch {
    return null;
  }
}

/**
 * After a sign-in is sent: keep the account and password if remembering is
 * on, forget whatever was kept if it is off.
 */
export function rememberSignIn(account: string, password: string, remember: boolean): void {
  try {
    if (remember && account !== '') {
      globalThis.localStorage?.setItem(REMEMBERED_ACCOUNT_KEY, account);
      globalThis.localStorage?.setItem(REMEMBERED_PASSWORD_KEY, password);
    } else {
      globalThis.localStorage?.removeItem(REMEMBERED_ACCOUNT_KEY);
      globalThis.localStorage?.removeItem(REMEMBERED_PASSWORD_KEY);
    }
  } catch {
    // Storage refused: nothing is kept.
  }
}
