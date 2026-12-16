<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-datacenter — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-datacenter-v1`
- **Display Name**: Murakumo Datacenter Planner
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `datacenterMurakumoPlannerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `datacenterMurakumoPlannerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Facility` (PK: `entityId`) — A physical datacenter facility that hosts operation cells and capacity reservations.
- `OperationCell` (PK: `entityId`) — A single planned datacenter operation (maintenance, incident response, access review) requiring attestation before execution.
- `AttestationGate` (PK: `entityId`) — A named attestation gate that must be satisfied before an operation cell can proceed to execution.
- `AccessAttestation` (PK: `entityId`) — A recorded attestation event confirming that a specific gate has been satisfied for an operation cell.
- `CapacityReservation` (PK: `entityId`) — A reservation of rack, power, or cooling capacity within a facility for a planned operation.
- `MurakumoEffect` (PK: `entityId`) — A declared effect produced when an operation cell is evaluated as ready, describing the collection of actions to be executed.
