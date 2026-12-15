import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace expireStaleAttestations {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationExpiryDays: {
      displayName: 'AttestationExpiryDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateDescription: {
      displayName: 'GateDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateName: {
      displayName: 'GateName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastAttestedAt: {
      displayName: 'LastAttestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Identifies and marks gates whose attestation has exceeded the configured expiry window, blocking dependent cells.
   */
  export interface Params {
    readonly attestationExpiryDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateDescription: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory: ActionParam.PrimitiveType<'boolean'>;

    readonly lastAttestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Identifies and marks gates whose attestation has exceeded the configured expiry window, blocking dependent cells.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: expireStaleAttestations.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<expireStaleAttestations.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Identifies and marks gates whose attestation has exceeded the configured expiry window, blocking dependent cells.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [attestationExpiryDays]
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateDescription
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMandatory
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAttestedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface expireStaleAttestations extends ActionDefinition<expireStaleAttestations.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'expireStaleAttestations';
    description: 'Identifies and marks gates whose attestation has exceeded the configured expiry window, blocking dependent cells.';
    displayName: 'Expire Stale Attestations';
    modifiedEntities: {
      AttestationGate: {
        created: true;
        modified: false;
      };
    };
    parameters: expireStaleAttestations.ParamsDefinition;
    rid: 'ri.action.expire-stale-attestations';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'expire-stale-attestations';

    signatures: expireStaleAttestations.Signatures;
  };
  apiName: 'expireStaleAttestations';
  type: 'action';
  unsanitizedApiName: 'expire-stale-attestations';
  osdkMetadata: typeof $osdkMetadata;
}

export const expireStaleAttestations: expireStaleAttestations = {
  apiName: 'expireStaleAttestations',
  type: 'action',
  unsanitizedApiName: 'expire-stale-attestations',
  osdkMetadata: $osdkMetadata,
};
