<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-vin — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-vin-v1`
- **Display Name**: VIN Edge Surface Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `vinEdgeSurfaceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `vinEdgeSurfaceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `XrpcEndpoint` (PK: `entityId`) — A single POST /xrpc/<method> route registered on the Cloudflare Worker edge surface.
- `McpToolCall` (PK: `entityId`) — An inbound MCP tools/call request forwarded by the XRPC rewrap layer to the MCP router.
- `McpRouter` (PK: `entityId`) — The MCP router instance that receives forwarded tools/call requests and dispatches to downstream handlers.
- `KotobaUiModule` (PK: `entityId`) — A shadow-cljs + reagent + kotoba-ui module compiled to WASM for the appview surface.
- `CloudflareWorker` (PK: `entityId`) — The deployed Cloudflare Worker artifact serving the vin.etzhayyim.com edge surface.
- `VinPlateRecord` (PK: `entityId`) — A vehicle registration plate record managed through the XRPC surface for VIN intelligence.
