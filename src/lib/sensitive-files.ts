// 哪些文件名不能随模板上传:环境变量、私钥、凭据,以及 .git / .ssh 这类目录。
// 只看路径,不看内容。浏览器、服务端和 scripts/upload-template.mjs 共用,改规则只改这里。

const DIRS = new Set([".git", ".ssh", ".aws", ".vercel", ".docker", ".gnupg", ".kube", ".azure", ".gcloud"]);

const NAMES = [
  /^\.env/,
  // *.env 不能全拦:Babylon.js 的环境贴图就是 environment.env
  /^(prod|production|dev|development|local|staging|test|secrets?)\.env$/,
  /^\.dev\.vars/,
  /^(\.npmrc|\.pypirc|\.netrc|_netrc|\.pgpass|\.htpasswd|\.git-credentials)$/,
  /^id_(rsa|dsa|ecdsa|ed25519)([._-].*)?$/,
  /\.(pem|key|p12|pfx|jks|keystore|ppk)$/,
  /^credentials$/,
  /credentials?([._-].*)?\.(json|ya?ml|toml|ini|txt|csv)$/,
  // 单数 secret 要在开头、后面只认环境名,免得误伤 secret-garden.json、open-secret.json 这类素材
  /(^secret|secrets)([._-](prod|production|dev|development|local|staging|test))?\.(json|ya?ml|toml|ini|txt)$/,
  /(^|[._-])client[._-]?secrets?([._-].*)?\.json$/,
  /service[._-]?account([._-]?key)?([._-].*)?\.json$/,
  /firebase-adminsdk.*\.json$/,
];

/** 命中的部分:敏感目录返回到该目录为止(shop/.git/),敏感文件返回整个路径,没命中返回 null */
function match(path: string): string | null {
  const parts = path.split(/[\\/]/).filter(Boolean);
  const dir = parts.findIndex((p) => DIRS.has(p.toLowerCase()));
  if (dir >= 0) return parts.slice(0, dir + 1).join("/") + (dir < parts.length - 1 || /[\\/]$/.test(path) ? "/" : "");
  const name = parts.at(-1)?.toLowerCase() ?? "";
  return NAMES.some((re) => re.test(name)) ? path : null;
}

export const isSensitivePath = (path: string) => match(path) !== null;

/** 列出敏感文件;整个目录都敏感时只列目录,一个 .git 不会刷出几千行 */
export function sensitivePaths(paths: string[]): string[] {
  return [...new Set(paths.map(match).filter((p): p is string => p !== null))];
}
