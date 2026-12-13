
import { Ontolio } from "./ontolio.js";
const g = new Ontolio();
g.entity("siteguard", "product", "SiteGuard");
g.entity("agent:web", "agent", "Web agent");
g.entity("site:shop", "site", "Customer site");
g.fact("agent:web", "screened-by", "siteguard", "siteguard-screen");
g.fact("site:shop", "injection-screen", "armed", "siteguard-screen");
g.fact("site:shop", "evidence", "hash-verified", "veritas");
console.log("Ontolio demo");
for (const f of g.ask("site:shop"))
  console.log(` ${f.subject} ${f.predicate} = ${f.object}  [${f.source}] sha256:${f.hash.slice(0,12)}...`);
console.log(" neighbors of siteguard:", g.neighbors("siteguard").join(", "));
