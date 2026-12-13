
// Ontolio: a small ontology layer for AI agents.
// Entities, relations, and facts with provenance. Every fact carries
// where it came from and a SHA-256 hash of its content, so an agent
// can show its work instead of just asserting.
import { createHash } from "node:crypto";

export class Ontolio {
  constructor() { this.entities = new Map(); this.facts = []; }
  entity(id, type, label) {
    const e = { id, type, label: label || id };
    this.entities.set(id, e); return e;
  }
  fact(subject, predicate, object, source) {
    const body = [subject, predicate, object, source].join("|");
    const f = { subject, predicate, object, source,
      hash: createHash("sha256").update(body).digest("hex"),
      at: new Date().toISOString() };
    this.facts.push(f); return f;
  }
  ask(subject, predicate) {
    return this.facts.filter(f => f.subject === subject &&
      (!predicate || f.predicate === predicate));
  }
  // Walk the graph outward, hop by hop. Depth 1 is direct relations,
  // depth 5 is five steps out: agent -> tool -> data -> policy -> approval.
  traverse(id, maxDepth = 5) {
    const seen = new Map([[id, 0]]); let frontier = [id];
    for (let depth = 1; depth <= maxDepth; depth++) {
      const next = [];
      for (const cur of frontier)
        for (const nb of this.neighbors(cur))
          if (!seen.has(nb)) { seen.set(nb, depth); next.push(nb); }
      frontier = next;
    }
    return [...seen.entries()].map(([node, depth]) => ({ node, depth }));
  }
  neighbors(id) {
    const out = new Set();
    for (const f of this.facts) {
      if (f.subject === id) out.add(f.object);
      if (f.object === id) out.add(f.subject);
    }
    return [...out];
  }
}
