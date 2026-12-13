# Ontolio

An ontology layer for AI agents. Entities and relations you can walk,
one to five hops out: agent, tool, data, policy, approval. Every fact
carries its source and a SHA-256 hash, so a traversal shows its work.

Use case: answer "what can this agent reach, and under what policy?"
by walking the graph, not by guessing.

Self-host it. No dependencies, Node 18+.

    npm run demo
    npm test

## Open core, paid tier

The self-hosting core in this repository is under the Business Source
License 1.1 (see LICENSE). It converts to Apache 2.0 on the change date.

Deep traversal analytics, governed write approvals, multi-tenant
policy, and audit export are the paid Enterprise tier. That source is not
in this repository. See ee/README.md.
