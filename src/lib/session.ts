import { recordStore } from "./records";
export function currentRecords() {
  return recordStore(
    localStorage.mh_user || sessionStorage.mh_user || "",
    localStorage,
    sessionStorage,
  );
}
export function authorize() {
  if (localStorage.mh_user || sessionStorage.mh_user) return true;
  sessionStorage.mh_redirect = location.href;
  location.replace("/sign-in");
  return false;
}
export function signOut() {
  localStorage.removeItem("mh_user");
  sessionStorage.removeItem("mh_user");
  location.assign("/sign-in");
}
export function element<T extends HTMLElement = HTMLElement>(id: string) {
  const el = document.getElementById(id);
  if (!el) throw new Error("Missing element " + id);
  return el as T;
}
