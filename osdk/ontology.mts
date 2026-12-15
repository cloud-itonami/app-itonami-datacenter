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
  description: "Common governed interface for cloud-itonami/app-itonami-datacenter under ADR-2608130100 and ADR-0093.",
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

export const objFacility = defineObject({
  apiName: "Facility",
  displayName: "Datacenter Facility",
  pluralDisplayName: "Datacenter Facilitys",
  description: "A physical datacenter facility that scopes all operational planning, capacity management, and access control.",
  primaryKeyPropertyApiName: "facilityId",
  titlePropertyApiName: "facilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    facilityId: str(),
    facilityName: str(),
    regionCode: str(),
    totalRackCapacity: int(),
    totalPowerKw: dbl(),
    coolingCapacityKw: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationCell = defineObject({
  apiName: "OperationCell",
  displayName: "Operation Cell",
  pluralDisplayName: "Operation Cells",
  description: "A single planned operational action within a facility, evaluated by the Murakumo planner for readiness.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellType: str(),
    plannedStart: ts(),
    plannedEnd: ts(),
    status: str(),
    missingGateCount: int(),
    effectCount: int(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationGate = defineObject({
  apiName: "AttestationGate",
  displayName: "Attestation Gate",
  pluralDisplayName: "Attestation Gates",
  description: "A named security or compliance gate that must be attested before an operation cell can proceed.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    gateDescription: str(),
    isMandatory: bool(),
    lastAttestedAt: ts(),
    attestationExpiryDays: int(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapacityReservation = defineObject({
  apiName: "CapacityReservation",
  displayName: "Capacity Reservation",
  pluralDisplayName: "Capacity Reservations",
  description: "A reservation of rack, power, or cooling resources within a facility for a planned operation.",
  primaryKeyPropertyApiName: "reservationId",
  titlePropertyApiName: "reservationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reservationId: str(),
    rackCount: int(),
    powerKw: dbl(),
    coolingKw: dbl(),
    reservationStart: ts(),
    reservationEnd: ts(),
    isConfirmed: bool(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccessAttestation = defineObject({
  apiName: "AccessAttestation",
  displayName: "Access Attestation",
  pluralDisplayName: "Access Attestations",
  description: "A record of physical access authorization for personnel entering a facility, including PII handling requirements.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    personnelId: str(),
    accessPurpose: str(),
    piiHandlingRequired: bool(),
    approvedAt: ts(),
    expiresAt: ts(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoEffect = defineObject({
  apiName: "MurakumoEffect",
  displayName: "Murakumo Effect",
  pluralDisplayName: "Murakumo Effects",
  description: "A declared effect that would be executed if an operation cell reaches ready state.",
  primaryKeyPropertyApiName: "effectId",
  titlePropertyApiName: "effectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    effectId: str(),
    effectType: str(),
    effectDescription: str(),
    isReversible: bool(),
    executionOrder: int(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFacilityContainsCell = defineLink({
  apiName: "facilityContainsCell",
  one: {
    object: objFacility,
    metadata: {
      apiName: "cells",
      displayName: "cells",
      pluralDisplayName: "cells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationCell,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkCellRequiresGate = defineLink({
  apiName: "cellRequiresGate",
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
      apiName: "gatingCells",
      displayName: "gatingCells",
      pluralDisplayName: "gatingCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkCellReservesCapacity = defineLink({
  apiName: "cellReservesCapacity",
  one: {
    object: objOperationCell,
    metadata: {
      apiName: "reservations",
      displayName: "reservations",
      pluralDisplayName: "reservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapacityReservation,
    metadata: {
      apiName: "reservedByCells",
      displayName: "reservedByCells",
      pluralDisplayName: "reservedByCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkFacilityHostsAccessAttestation = defineLink({
  apiName: "facilityHostsAccessAttestation",
  one: {
    object: objFacility,
    metadata: {
      apiName: "accessAttestations",
      displayName: "accessAttestations",
      pluralDisplayName: "accessAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccessAttestation,
    metadata: {
      apiName: "hostFacility",
      displayName: "hostFacility",
      pluralDisplayName: "hostFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkCellProducesEffect = defineLink({
  apiName: "cellProducesEffect",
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
      apiName: "originatingCells",
      displayName: "originatingCells",
      pluralDisplayName: "originatingCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const actionEvaluateCellReadiness = defineCreateObjectAction({
  objectType: objOperationCell,
  apiName: "evaluate-cell-readiness",
  displayName: "Evaluate Cell Readiness",
  description: "Re-evaluates all required attestation gates for an operation cell and updates its status to blocked or ready based on current gate attestations.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellType: reqStr(),
    plannedStart: reqTs(),
    plannedEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGateAttestation = defineCreateObjectAction({
  objectType: objAttestationGate,
  apiName: "record-gate-attestation",
  displayName: "Record Gate Attestation",
  description: "Records a successful attestation for a gate, updating the lastAttestedAt timestamp and resetting expiry.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    gateDescription: reqStr(),
    isMandatory: reqBool(),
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
  description: "Creates a new capacity reservation within a facility for a planned operation, validating against current available resources.",
  status: "active",
  parameterConfiguration: {
    reservationId: reqStr(),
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

export const actionApproveAccessAttestation = defineCreateObjectAction({
  objectType: objAccessAttestation,
  apiName: "approve-access-attestation",
  displayName: "Approve Access Attestation",
  description: "Approves a pending physical access request, setting the approvedAt timestamp and computing expiry.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    personnelId: reqStr(),
    accessPurpose: reqStr(),
    piiHandlingRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExpireStaleAttestations = defineCreateObjectAction({
  objectType: objAttestationGate,
  apiName: "expire-stale-attestations",
  displayName: "Expire Stale Attestations",
  description: "Identifies and marks gates whose attestation has exceeded the configured expiry window, blocking dependent cells.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    gateDescription: reqStr(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
