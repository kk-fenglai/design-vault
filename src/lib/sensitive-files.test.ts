import assert from "node:assert/strict";
import test from "node:test";
import { isSensitivePath, sensitivePaths } from "./sensitive-files.ts";

const blocked = [
  ".env", "shop/.env.local", "shop/.ENV.Production", "a/b/.envrc", "config/prod.env", ".dev.vars",
  "certs/server.pem", "certs/Server.KEY", "a.p12", "a.pfx", "android/release.jks",
  ".npmrc", "x/.netrc", "x/.git-credentials", ".htpasswd",
  "id_rsa", "keys/id_ed25519.pub", "id_rsa_work",
  "shop/.git/config", ".ssh/known_hosts", "x/.AWS/credentials", ".vercel/project.json", "shop\\.env",
  "credentials.json", "awsCredentials.json", "credentials.prod.yml", "secrets.json", "app-secrets.yaml", "secret.prod.json",
  "client_secret_123.apps.googleusercontent.com.json", "serviceAccountKey.json", "gcp-service-account-prod.json", "shop-firebase-adminsdk-ab1.json",
];
const allowed = [
  "index.html", "js/keyboard.js", "keyboard.json", "i18n/key.json", "i18n/keys.ts", "locales/en/auth.json", "tokens.json",
  "img/secret-garden.jpg", "lottie/secret-garden.json", "lottie/open-secret.json", "secret.html", "js/credentials.js",
  "assets/environment.env", "env.js", "environment.js", "monkey.png", "public.keynote.html", "id_rsa-guide/index.html",
  ".well-known/security.txt", "git/index.html", "aws/logo.svg", ".github/workflows/ci.yml",
];

for (const path of blocked) test(`blocks ${path}`, () => assert.equal(isSensitivePath(path), true));
for (const path of allowed) test(`allows ${path}`, () => assert.equal(isSensitivePath(path), false));

test("lists each file once and collapses a sensitive directory to one line", () => {
  assert.deepEqual(sensitivePaths(["shop/index.html", "shop/.git/config", "shop/.git/objects/ab", "shop/.env", "shop/.env"]), ["shop/.git/", "shop/.env"]);
});
