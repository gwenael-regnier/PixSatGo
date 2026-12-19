// Contrôles de base avant publication : syntaxe, absence de clé, serveurs externes attendus.
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../PixSatGo.html", import.meta.url), "utf8");
const checks = {};

// 1. Le script en ligne est syntaxiquement valide.
const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
checks.inlineScriptParses = scripts.length > 0 && scripts.every(code => { try { new vm.Script(code); return true; } catch { return false; } });

// 2. Aucune clé ni jeton écrit en dur.
checks.noHardcodedKey = !/[?&](key|token|sig|sv|se|sp)=[A-Za-z0-9%_.-]{8,}/.test(html) && !/\b(api[_-]?key|secret)\b\s*[:=]\s*["'][^"']{8,}/i.test(html);

// 3. Seuls les serveurs attendus sont appelés.
const allowed = new Set([
  "cdnjs.cloudflare.com", "cdn.jsdelivr.net", "tile.openstreetmap.org", "www.openstreetmap.org",
  "nominatim.openstreetmap.org", "planetarycomputer.microsoft.com", "earth-search.aws.element84.com",
  "gibs.earthdata.nasa.gov"
]);
const hosts = [...new Set([...html.matchAll(/https?:\/\/([A-Za-z0-9.-]+)/g)].map(m => m[1]))];
const unexpected = hosts.filter(h => !allowed.has(h));
checks.onlyExpectedHosts = unexpected.length === 0;

// 4. Les bibliothèques chargées depuis un CDN ont une version fixe.
const cdn = [...html.matchAll(/<(?:script|link)[^>]+(?:src|href)="(https:\/\/(?:cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)[^"]+)"/g)].map(m => m[1]);
checks.cdnVersionsPinned = cdn.length > 0 && cdn.every(url => /\d+\.\d+\.\d+/.test(url));

// 5. En-tête de licence présent.
checks.licenseHeader = /Licence MIT/.test(html);

const failed = Object.entries(checks).filter(([, ok]) => !ok).map(([name]) => name);
console.log(JSON.stringify({ checks, hosts, unexpected, failed }, null, 2));
if (failed.length) process.exitCode = 1;
