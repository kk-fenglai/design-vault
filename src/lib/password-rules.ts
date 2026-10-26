// 密码长度规则;不依赖 node:crypto,浏览器和服务端共用
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

export function validPassword(password: unknown): password is string {
  return typeof password === "string" && password.length >= PASSWORD_MIN && password.length <= PASSWORD_MAX;
}
