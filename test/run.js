
import { Ontolio } from "../src/ontolio.js";
import assert from "node:assert";
const g = new Ontolio();
g.entity("a","thing"); g.fact("a","is","ready","test");
assert.equal(g.ask("a").length, 1);
assert.equal(g.ask("a")[0].hash.length, 64);
assert.deepEqual(g.neighbors("a"), ["ready"]);
console.log("ontolio tests pass");
