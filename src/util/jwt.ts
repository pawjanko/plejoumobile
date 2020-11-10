import jwtDecode from "jwt-decode";

export function getUserId(token: string): string | null {
  if (!token) {
    return null;
  }
  // @ts-ignore
  return jwtDecode(token).sub;
}
