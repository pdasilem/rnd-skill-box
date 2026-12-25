---
name: rnd-query
description: "Search the FPF knowledge base and display hypothesis details with assurance information"
---

# Query Knowledge

Search the FPF knowledge base and display hypothesis details with assurance information.

Records are described in `../rnd-propose-hypotheses/STORAGE.md`. Read it first.

## Action (Run-Time)

1. **Search** the hypothesis and DRR records by user query.
2. **For each found hypothesis**, display:
   - Basic info: title, layer (L0/L1/L2), kind, scope
   - If layer >= L1: read the audit section for the trust level
   - If has dependencies: show dependency graph
   - Evidence summary if exists
3. **Present results** in table format.

## Search Locations

| Location | Contents |
|----------|----------|
| `status: L0` | Proposed hypotheses |
| `status: L1` | Verified hypotheses |
| `status: L2` | Validated hypotheses |
| `status: invalid` | Rejected hypotheses |
| `<topic>-DRR-*` | Design Rationale Records |
| `<topic>-ev-*`, `<topic>-audit-*` | Evidence and audit records |

## Output Format

```markdown
## Search Results for "<query>"

### Hypotheses Found

| Hypothesis | Layer | Kind | Trust |
|------------|-------|------|-------|
| redis-caching | L2 | system | checked here |
| cdn-edge | L2 | system | taken from others' data |

### redis-caching (L2)

**Title**: Use Redis for Caching
**Kind**: system
**Scope**: High-load systems, Linux only

**Trust**: checked here
**Weakest Link**: internal test

**Dependencies**:
```
[redis-caching: checked here]
  └── (no dependencies)
```

**Evidence**:
- ev-benchmark-redis-caching-2025-01-15 (internal, PASS)

### cdn-edge (L2)

**Title**: Use CDN Edge Cache
**Kind**: system
**Scope**: Static content delivery

**Trust**: taken from others' data
**Weakest Link**: external docs (CL1)

**Evidence**:
- ev-research-cdn-2025-01-10 (external, PASS)
```

## Search Methods

### By Keyword

Search record contents for matching text:

```
/rndsb:rnd-query caching
-> Finds all hypotheses with "caching" in title or content
```

### By Specific ID

Look up a specific hypothesis:

```
/rndsb:rnd-query redis-caching
-> Shows full details for redis-caching
-> Displays dependency tree
-> Shows what the trust rests on
```

### By Layer

Filter by knowledge layer:

```
/rndsb:rnd-query L2
-> Lists all L2 hypotheses with their trust levels
```

### By Decision

Search decision records:

```
/rndsb:rnd-query DRR
-> Lists all Design Rationale Records
-> Shows what each DRR selected/rejected
```

## Trust Display

For L1+ hypotheses, read the audit section and display the trust level, the weakest link and what is not covered.

## Dependency Tree Display

If hypothesis has `depends_on`, show the tree:

```
[api-gateway: checked in similar conditions]
  └── [auth-module: checked here]
  └── [rate-limiter: checked in similar conditions]
```

## Examples

**Search by keyword:**
```
User: /rndsb:rnd-query caching

Results:
| Hypothesis | Layer | Trust |
|------------|-------|-------|
| redis-caching | L2 | checked here |
| cdn-edge-cache | L2 | taken from others' data |
| lru-cache | invalid | N/A |
```

**Query specific hypothesis:**
```
User: /rndsb:rnd-query redis-caching

# redis-caching (L2)

Title: Use Redis for Caching
Kind: system
Scope: High-load systems
Trust: checked here
Evidence: 2 records
```

**Query decisions:**
```
User: /rndsb:rnd-query DRR

# Design Rationale Records

| DRR | Date | Winner | Rejected |
|-----|------|--------|----------|
| DRR-2025-01-15-caching | 2025-01-15 | redis-caching | cdn-edge |
```
