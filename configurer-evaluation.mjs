import { randomBytes, pbkdf2Sync, createCipheriv } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
let url;
try {
  url = new URL(process.argv[2]);
  if (url.protocol !== "https:" || url.username || url.password) throw new Error();
} catch {
  console.error('Usage : node configurer-evaluation.mjs "https://adresse-de-l-examen"');
  process.exit(1);
}
const custom = process.argv.includes("--password-stdin");
const password = custom ? readFileSync(0, "utf8").replace(/\r?\n$/, "") : randomBytes(12).toString("base64url");
if (!password.trim()) {
  console.error("Le mot de passe est vide.");
  process.exit(1);
}
const salt = randomBytes(16);
const iv = randomBytes(12);
const iterations = 600000;
const key = pbkdf2Sync(password, salt, iterations, 32, "sha256");
const cipher = createCipheriv("aes-256-gcm", key, iv);
const data = Buffer.concat([cipher.update(url.href, "utf8"), cipher.final(), cipher.getAuthTag()]);
const config = { salt: salt.toString("base64"), iv: iv.toString("base64"), data: data.toString("base64"), iterations };
writeFileSync(new URL("./evaluation-config.js", import.meta.url), "window.MG_EVALUATION = " + JSON.stringify(config) + ";\n");
if (custom) console.log("Évaluation configurée.");
else console.log("Mot de passe à transmettre aux participants pendant la formation :", password);
