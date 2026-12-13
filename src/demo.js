
import { Ontolio } from "./ontolio.js";
const g = new Ontolio();
g.entity("forge-tms", "product", "Forge TMS");
g.entity("cora", "agent", "Cora");
g.entity("carrier:acme", "carrier", "Acme Hauling");
g.fact("cora", "dispatches-for", "forge-tms", "product-manual");
g.fact("carrier:acme", "authority", "active", "fmcsa-safer");
g.fact("carrier:acme", "insurance", "verified", "fmcsa-li");
console.log("Ontolio demo");
for (const f of g.ask("carrier:acme"))
  console.log(` ${f.subject} ${f.predicate} = ${f.object}  [${f.source}] sha256:${f.hash.slice(0,12)}...`);
console.log(" neighbors of forge-tms:", g.neighbors("forge-tms").join(", "));
