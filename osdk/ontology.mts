import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "A single POST /xrpc/<method> route registered on the Cloudflare Worker edge surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    method: str(),
    isActive: bool(),
    lastDeployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpToolCall = defineObject({
  apiName: "McpToolCall",
  displayName: "MCP Tool Call",
  pluralDisplayName: "MCP Tool Calls",
  description: "An inbound MCP tools/call request forwarded by the XRPC rewrap layer to the MCP router.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    toolName: str(),
    payloadSizeBytes: int(),
    invokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpRouter = defineObject({
  apiName: "McpRouter",
  displayName: "MCP Router",
  pluralDisplayName: "MCP Routers",
  description: "The MCP router instance that receives forwarded tools/call requests and dispatches to downstream handlers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routerVersion: str(),
    isHealthy: bool(),
    maxConcurrency: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaUiModule = defineObject({
  apiName: "KotobaUiModule",
  displayName: "Kotoba UI Module",
  pluralDisplayName: "Kotoba UI Modules",
  description: "A shadow-cljs + reagent + kotoba-ui module compiled to WASM for the appview surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    compiledAt: ts(),
    bundleSizeBytes: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCloudflareWorker = defineObject({
  apiName: "CloudflareWorker",
  displayName: "Cloudflare Worker",
  pluralDisplayName: "Cloudflare Workers",
  description: "The deployed Cloudflare Worker artifact serving the vin.etzhayyim.com edge surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    entrypoint: str(),
    isDeployed: bool(),
    lastDeployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVinPlateRecord = defineObject({
  apiName: "VinPlateRecord",
  displayName: "VIN Plate Record",
  pluralDisplayName: "VIN Plate Records",
  description: "A vehicle registration plate record managed through the XRPC surface for VIN intelligence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plateNumber: str(),
    vinCode: str(),
    registrationStatus: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkXrpcEndpointForwardsTo = defineLink({
  apiName: "xrpcEndpointForwardsTo",
  one: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "routedEndpoints",
      displayName: "routedEndpoints",
      pluralDisplayName: "routedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpRouter,
    metadata: {
      apiName: "forwardingEndpoint",
      displayName: "forwardingEndpoint",
      pluralDisplayName: "forwardingEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMcpToolCallDispatchedTo = defineLink({
  apiName: "mcpToolCallDispatchedTo",
  one: {
    object: objMcpToolCall,
    metadata: {
      apiName: "dispatchedCalls",
      displayName: "dispatchedCalls",
      pluralDisplayName: "dispatchedCalls",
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

export const linkCloudflareWorkerHosts = defineLink({
  apiName: "cloudflareWorkerHosts",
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

export const linkCloudflareWorkerServes = defineLink({
  apiName: "cloudflareWorkerServes",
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

export const linkVinPlateRecordQueriedVia = defineLink({
  apiName: "vinPlateRecordQueriedVia",
  one: {
    object: objVinPlateRecord,
    metadata: {
      apiName: "queriedRecords",
      displayName: "queriedRecords",
      pluralDisplayName: "queriedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "queryingEndpoint",
      displayName: "queryingEndpoint",
      pluralDisplayName: "queryingEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "vinEdgeSurfaceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "vinEdgeSurfaceGovernedRecords",
      displayName: "vinEdgeSurfaceGovernedRecords",
      pluralDisplayName: "vinEdgeSurfaceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "vinEdgeSurfaceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "vinEdgeSurfaceDomainItems",
      displayName: "vinEdgeSurfaceDomainItems",
      pluralDisplayName: "vinEdgeSurfaceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateXrpcEndpoint = defineCreateObjectAction({
  objectType: objXrpcEndpoint,
  apiName: "activate-xrpc-endpoint",
  displayName: "Activate XRPC Endpoint",
  description: "Activates a registered XRPC endpoint on the Cloudflare Worker edge surface, enabling POST /xrpc/<method> routing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    method: reqStr(),
    isActive: reqBool(),
    lastDeployedAt: reqTs(),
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
  displayName: "Deploy Cloudflare Worker",
  description: "Triggers a wrangler deployment of the Cloudflare Worker artifact to the vin.etzhayyim.com edge.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    entrypoint: reqStr(),
    isDeployed: reqBool(),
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
  displayName: "Compile Kotoba UI Module",
  description: "Invokes amu compile --target wasm32-browser to produce a WASM bundle for the specified Kotoba UI module.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    compiledAt: reqTs(),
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
  description: "Registers a new vehicle plate with its associated VIN code into the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plateNumber: reqStr(),
    vinCode: reqStr(),
    registrationStatus: reqStr(),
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
  displayName: "Forward MCP Tool Call",
  description: "Forwards an inbound MCP tools/call request from the XRPC rewrap layer to the MCP router for dispatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    toolName: reqStr(),
    payloadSizeBytes: reqInt(),
    invokedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
