export const REPO_FULL_NAME = "cloud-itonami/app-itonami-datacenter" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-datacenter-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.datacentermurakumoplanner" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDatacenter" as const;
export const ONTOLOGY_DISPLAY_NAME = "Murakumo Datacenter Operations Planner" as const;
export const ONTOLOGY_SUMMARY = "Ontology for facility-scoped datacenter operations planning, gate attestation, and cell-level readiness determination within the Murakumo planner system." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/datacenter-murakumo-planner-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Facility": "facilityId",
  "OperationCell": "cellId",
  "AttestationGate": "gateId",
  "CapacityReservation": "reservationId",
  "AccessAttestation": "attestationId",
  "MurakumoEffect": "effectId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-cell-readiness": {
    "objectType": "OperationCell",
    "primaryKey": "cellId"
  },
  "record-gate-attestation": {
    "objectType": "AttestationGate",
    "primaryKey": "gateId"
  },
  "reserve-facility-capacity": {
    "objectType": "CapacityReservation",
    "primaryKey": "reservationId"
  },
  "approve-access-attestation": {
    "objectType": "AccessAttestation",
    "primaryKey": "attestationId"
  },
  "expire-stale-attestations": {
    "objectType": "AttestationGate",
    "primaryKey": "gateId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
