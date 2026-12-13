
import { Ontolio } from "./ontolio.js";
const g = new Ontolio();
g.fact("agent", "uses", "tool:browser", "runtime");
g.fact("tool:browser", "reads", "data:customer-records", "runtime");
g.fact("data:customer-records", "governed-by", "policy:pii", "policy-store");
g.fact("policy:pii", "requires", "approval:human", "policy-store");
g.fact("approval:human", "granted-by", "owner", "approval-log");
console.log("Ontolio demo: five hops from agent");
for (const { node, depth } of g.traverse("agent", 5))
  console.log(` hop ${depth}  ${node}`);
