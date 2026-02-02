import http from "./httpServices";

export function checkStatus(email) {
  return http.post("/User/UserStatus", email);
}
