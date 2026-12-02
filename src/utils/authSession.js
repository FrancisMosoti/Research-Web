export const authTokenStorageKey = "tvetcdacc-auth-token";
export const authUserEmailStorageKey = "tvetcdacc-auth-email";
export const authUserNameStorageKey = "tvetcdacc-auth-name";

export function clearAuthSession() {
  sessionStorage.removeItem(authTokenStorageKey);
  sessionStorage.removeItem(authUserEmailStorageKey);
  sessionStorage.removeItem(authUserNameStorageKey);
}
