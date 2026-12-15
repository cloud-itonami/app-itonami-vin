export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vinedgesurface" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVin" as const;
export const ONTOLOGY_DISPLAY_NAME = "VIN Edge Surface Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Cloudflare Worker edge surface that rewraps XRPC requests as MCP tools/call invocations and routes them to downstream MCP routers." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vin-edge-surface-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "XrpcEndpoint": "entityId",
  "McpToolCall": "entityId",
  "McpRouter": "entityId",
  "CloudflareWorker": "entityId",
  "KotobaUiModule": "entityId",
  "VinPlateRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-xrpc-endpoint": {
    "objectType": "XrpcEndpoint",
    "primaryKey": "entityId"
  },
  "forward-tool-call": {
    "objectType": "McpToolCall",
    "primaryKey": "entityId"
  },
  "deploy-worker": {
    "objectType": "CloudflareWorker",
    "primaryKey": "entityId"
  },
  "compile-kotoba-module": {
    "objectType": "KotobaUiModule",
    "primaryKey": "entityId"
  },
  "register-vin-plate": {
    "objectType": "VinPlateRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
