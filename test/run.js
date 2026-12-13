
import { Ontolio } from "../src/ontolio.js";
import assert from "node:assert";
const g = new Ontolio();
g.entity("a","thing"); g.fact("a","is","ready","test");
assert.equal(g.ask("a").length, 1);
assert.equal(g.ask("a")[0].hash.length, 64);
assert.deepEqual(g.neighbors("a"), ["ready"]);
g.fact("ready","leads-to","done","test");
assert.equal(g.traverse("a",5).find(x=>x.node==="done").depth,2);
console.log("ontolio tests pass");
