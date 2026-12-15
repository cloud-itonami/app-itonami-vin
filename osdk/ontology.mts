import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-vin under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "A registered XRPC method endpoint exposed on the vin.etzhayyim.com edge surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodPath: str(),
    isActive: bool(),
    lastInvokedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpToolCall = defineObject({
  apiName: "McpToolCall",
  displayName: "MCP Tool Call",
  pluralDisplayName: "MCP Tool Calls",
  description: "An MCP tools/call invocation produced by rewrapping an incoming XRPC request body.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    toolName: str(),
    payloadSizeBytes: int(),
    isForwarded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpRouter = defineObject({
  apiName: "McpRouter",
  displayName: "MCP Router",
  pluralDisplayName: "MCP Routers",
  description: "The downstream MCP router destination that receives forwarded tools/call requests.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routerUrl: str(),
    isHealthy: bool(),
    avgLatencyMs: dbl(),
    lastHealthCheckAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCloudflareWorker = defineObject({
  apiName: "CloudflareWorker",
  displayName: "Cloudflare Worker",
  pluralDisplayName: "Cloudflare Workers",
  description: "The deployed Cloudflare Worker instance that hosts the single POST /xrpc/<method> route.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    entrypointPath: str(),
    assetRootPath: str(),
    isDeployed: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaUiModule = defineObject({
  apiName: "KotobaUiModule",
  displayName: "Kotoba UI Module",
  pluralDisplayName: "Kotoba UI Modules",
  description: "A shadow-cljs + reagent + kotoba-ui module compiled to WASM for the browser surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleSourcePath: str(),
    compileTarget: str(),
    bundleSizeBytes: int(),
    lastCompiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVinPlateRecord = defineObject({
  apiName: "VinPlateRecord",
  displayName: "VIN Plate Record",
  pluralDisplayName: "VIN Plate Records",
  description: "A vehicle registration plate record referenced by the appview UI layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plateNumber: str(),
    vinCode: str(),
    isRegistered: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkerHostsEndpoint = defineLink({
  apiName: "workerHostsEndpoint",
  one: {
    object: objCloudflareWorker,
    metadata: {
      apiName: "hostedEndpoints",
      displayName: "hostedEndpoints",
      pluralDisplayName: "hostedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "hostingWorker",
      displayName: "hostingWorker",
      pluralDisplayName: "hostingWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEndpointRewrapsToToolCall = defineLink({
  apiName: "endpointRewrapsToToolCall",
  one: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "rewrappedToolCalls",
      displayName: "rewrappedToolCalls",
      pluralDisplayName: "rewrappedToolCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpToolCall,
    metadata: {
      apiName: "rewrappingEndpoint",
      displayName: "rewrappingEndpoint",
      pluralDisplayName: "rewrappingEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToolCallForwardsToRouter = defineLink({
  apiName: "toolCallForwardsToRouter",
  one: {
    object: objMcpToolCall,
    metadata: {
      apiName: "forwardedToolCalls",
      displayName: "forwardedToolCalls",
      pluralDisplayName: "forwardedToolCalls",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpRouter,
    metadata: {
      apiName: "receivingRouter",
      displayName: "receivingRouter",
      pluralDisplayName: "receivingRouter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerServesUiModule = defineLink({
  apiName: "workerServesUiModule",
  one: {
    object: objCloudflareWorker,
    metadata: {
      apiName: "servedModules",
      displayName: "servedModules",
      pluralDisplayName: "servedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaUiModule,
    metadata: {
      apiName: "servingWorker",
      displayName: "servingWorker",
      pluralDisplayName: "servingWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUiModuleDisplaysPlate = defineLink({
  apiName: "uiModuleDisplaysPlate",
  one: {
    object: objKotobaUiModule,
    metadata: {
      apiName: "displayedPlates",
      displayName: "displayedPlates",
      pluralDisplayName: "displayedPlates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVinPlateRecord,
    metadata: {
      apiName: "displayingModule",
      displayName: "displayingModule",
      pluralDisplayName: "displayingModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionActivateXrpcEndpoint = defineCreateObjectAction({
  objectType: objXrpcEndpoint,
  apiName: "activate-xrpc-endpoint",
  displayName: "Activate XRPC Endpoint",
  description: "Marks an XRPC endpoint as active and begins accepting POST /xrpc/<method> traffic.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    methodPath: reqStr(),
    isActive: reqBool(),
    lastInvokedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionForwardToolCall = defineCreateObjectAction({
  objectType: objMcpToolCall,
  apiName: "forward-tool-call",
  displayName: "Forward Tool Call",
  description: "Forwards a rewrapped MCP tools/call payload to the designated MCP router.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    toolName: reqStr(),
    payloadSizeBytes: reqInt(),
    isForwarded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWorker = defineCreateObjectAction({
  objectType: objCloudflareWorker,
  apiName: "deploy-worker",
  displayName: "Deploy Worker",
  description: "Deploys the Cloudflare Worker with the current wrangler.jsonc configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    entrypointPath: reqStr(),
    assetRootPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileKotobaModule = defineCreateObjectAction({
  objectType: objKotobaUiModule,
  apiName: "compile-kotoba-module",
  displayName: "Compile Kotoba Module",
  description: "Triggers amu compile --target wasm32-browser for the specified kotoba source module.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleSourcePath: reqStr(),
    compileTarget: reqStr(),
    bundleSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterVinPlate = defineCreateObjectAction({
  objectType: objVinPlateRecord,
  apiName: "register-vin-plate",
  displayName: "Register VIN Plate",
  description: "Registers a new vehicle registration plate with its associated VIN code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plateNumber: reqStr(),
    vinCode: reqStr(),
    isRegistered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
