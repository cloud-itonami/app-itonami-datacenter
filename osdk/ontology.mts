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

export const objFacility = defineObject({
  apiName: "Facility",
  displayName: "Facility",
  pluralDisplayName: "Facilitys",
  description: "A physical datacenter facility that hosts operation cells and capacity reservations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityCode: str(),
    rackCapacity: int(),
    powerCapacityKw: dbl(),
    coolingCapacityKw: dbl(),
    lastHealthCheck: ts(),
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

export const objOperationCell = defineObject({
  apiName: "OperationCell",
  displayName: "Operation Cell",
  pluralDisplayName: "Operation Cells",
  description: "A single planned datacenter operation (maintenance, incident response, access review) requiring attestation before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellPlan: str(),
    operationType: str(),
    requiredGateCount: int(),
    status: str(),
    plannedStart: ts(),
    plannedEnd: ts(),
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

export const objAttestationGate = defineObject({
  apiName: "AttestationGate",
  displayName: "Attestation Gate",
  pluralDisplayName: "Attestation Gates",
  description: "A named attestation gate that must be satisfied before an operation cell can proceed to execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    baselineDescription: str(),
    isActive: bool(),
    lastAttestedAt: ts(),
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

export const objAccessAttestation = defineObject({
  apiName: "AccessAttestation",
  displayName: "Access Attestation",
  pluralDisplayName: "Access Attestations",
  description: "A recorded attestation event confirming that a specific gate has been satisfied for an operation cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestedBy: str(),
    attestedAt: ts(),
    expiresAt: ts(),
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

export const objCapacityReservation = defineObject({
  apiName: "CapacityReservation",
  displayName: "Capacity Reservation",
  pluralDisplayName: "Capacity Reservations",
  description: "A reservation of rack, power, or cooling capacity within a facility for a planned operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rackCount: int(),
    powerKw: dbl(),
    coolingKw: dbl(),
    reservedFrom: ts(),
    reservedTo: ts(),
    isConfirmed: bool(),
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

export const objMurakumoEffect = defineObject({
  apiName: "MurakumoEffect",
  displayName: "Murakumo Effect",
  pluralDisplayName: "Murakumo Effects",
  description: "A declared effect produced when an operation cell is evaluated as ready, describing the collection of actions to be executed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    effectCollection: str(),
    effectDescription: str(),
    isExecuted: bool(),
    executedAt: ts(),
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

export const linkFacilityHostsOperationCell = defineLink({
  apiName: "facilityHostsOperationCell",
  one: {
    object: objFacility,
    metadata: {
      apiName: "operationCells",
      displayName: "operationCells",
      pluralDisplayName: "operationCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationCell,
    metadata: {
      apiName: "hostingFacility",
      displayName: "hostingFacility",
      pluralDisplayName: "hostingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationCellRequiresGate = defineLink({
  apiName: "operationCellRequiresGate",
  one: {
    object: objOperationCell,
    metadata: {
      apiName: "requiredGates",
      displayName: "requiredGates",
      pluralDisplayName: "requiredGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationGate,
    metadata: {
      apiName: "requiredByCells",
      displayName: "requiredByCells",
      pluralDisplayName: "requiredByCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateSatisfiedByAttestation = defineLink({
  apiName: "gateSatisfiedByAttestation",
  one: {
    object: objAttestationGate,
    metadata: {
      apiName: "satisfyingAttestations",
      displayName: "satisfyingAttestations",
      pluralDisplayName: "satisfyingAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccessAttestation,
    metadata: {
      apiName: "satisfiedGate",
      displayName: "satisfiedGate",
      pluralDisplayName: "satisfiedGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacilityReservesCapacity = defineLink({
  apiName: "facilityReservesCapacity",
  one: {
    object: objFacility,
    metadata: {
      apiName: "capacityReservations",
      displayName: "capacityReservations",
      pluralDisplayName: "capacityReservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapacityReservation,
    metadata: {
      apiName: "reservingFacility",
      displayName: "reservingFacility",
      pluralDisplayName: "reservingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationCellProducesEffect = defineLink({
  apiName: "operationCellProducesEffect",
  one: {
    object: objOperationCell,
    metadata: {
      apiName: "declaredEffects",
      displayName: "declaredEffects",
      pluralDisplayName: "declaredEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoEffect,
    metadata: {
      apiName: "originatingCell",
      displayName: "originatingCell",
      pluralDisplayName: "originatingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "datacenterMurakumoPlannerToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "datacenterMurakumoPlannerGovernedRecords",
      displayName: "datacenterMurakumoPlannerGovernedRecords",
      pluralDisplayName: "datacenterMurakumoPlannerGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacility,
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
  apiName: "datacenterMurakumoPlannerToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "datacenterMurakumoPlannerDomainItems",
      displayName: "datacenterMurakumoPlannerDomainItems",
      pluralDisplayName: "datacenterMurakumoPlannerDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacility,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveAccessAttestation = defineCreateObjectAction({
  objectType: objAccessAttestation,
  apiName: "approve-access-attestation",
  displayName: "Approve Access Attestation",
  description: "Approve a pending access attestation, binding it to VALIDATE_AND_EXECUTE mode via the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestedBy: reqStr(),
    attestedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCellReadiness = defineCreateObjectAction({
  objectType: objOperationCell,
  apiName: "evaluate-cell-readiness",
  displayName: "Evaluate Cell Readiness",
  description: "Evaluate whether an operation cell has all 7 required attestation gates satisfied and transition its status to ready or blocked.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellPlan: reqStr(),
    operationType: reqStr(),
    requiredGateCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExpireStaleAttestations = defineCreateObjectAction({
  objectType: objAccessAttestation,
  apiName: "expire-stale-attestations",
  displayName: "Expire Stale Attestations",
  description: "Identify and expire attestations whose expiresAt timestamp has passed, marking them as no longer valid.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestedBy: reqStr(),
    attestedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGateAttestation = defineCreateObjectAction({
  objectType: objAccessAttestation,
  apiName: "record-gate-attestation",
  displayName: "Record Gate Attestation",
  description: "Record a new attestation event linking a specific gate to a satisfied attestation with a validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestedBy: reqStr(),
    attestedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReserveFacilityCapacity = defineCreateObjectAction({
  objectType: objCapacityReservation,
  apiName: "reserve-facility-capacity",
  displayName: "Reserve Facility Capacity",
  description: "Create a new capacity reservation within a facility for rack, power, and cooling resources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rackCount: reqInt(),
    powerKw: reqDbl(),
    coolingKw: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
