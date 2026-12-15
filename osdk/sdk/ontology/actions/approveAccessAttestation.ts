import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveAccessAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessPurpose: {
      displayName: 'AccessPurpose';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    facilityId: {
      displayName: 'FacilityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    personnelId: {
      displayName: 'PersonnelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    piiHandlingRequired: {
      displayName: 'PiiHandlingRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Approves a pending physical access request, setting the approvedAt timestamp and computing expiry.
   */
  export interface Params {
    readonly accessPurpose: ActionParam.PrimitiveType<'string'>;

    readonly approvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly facilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly personnelId: ActionParam.PrimitiveType<'string'>;

    readonly piiHandlingRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a pending physical access request, setting the approvedAt timestamp and computing expiry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveAccessAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveAccessAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a pending physical access request, setting the approvedAt timestamp and computing expiry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accessPurpose
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvedAt]
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} [facilityId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} personnelId
 * @param {ActionParam.PrimitiveType<"boolean">} piiHandlingRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveAccessAttestation extends ActionDefinition<approveAccessAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveAccessAttestation';
    description: 'Approves a pending physical access request, setting the approvedAt timestamp and computing expiry.';
    displayName: 'Approve Access Attestation';
    modifiedEntities: {
      AccessAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveAccessAttestation.ParamsDefinition;
    rid: 'ri.action.approve-access-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-access-attestation';

    signatures: approveAccessAttestation.Signatures;
  };
  apiName: 'approveAccessAttestation';
  type: 'action';
  unsanitizedApiName: 'approve-access-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveAccessAttestation: approveAccessAttestation = {
  apiName: 'approveAccessAttestation',
  type: 'action',
  unsanitizedApiName: 'approve-access-attestation',
  osdkMetadata: $osdkMetadata,
};
