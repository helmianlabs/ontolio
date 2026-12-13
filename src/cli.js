
#!/usr/bin/env node
import { Ontolio } from "./ontolio.js";
const g = new Ontolio();
g.fact("demo", "status", "ready", "cli");
console.log(JSON.stringify(g.ask("demo"), null, 2));
