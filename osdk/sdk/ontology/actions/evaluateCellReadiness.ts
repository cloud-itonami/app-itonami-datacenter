import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateCellReadiness {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellType: {
      displayName: 'CellType';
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
    effectCount: {
      displayName: 'EffectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    missingGateCount: {
      displayName: 'MissingGateCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    plannedEnd: {
      displayName: 'PlannedEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    plannedStart: {
      displayName: 'PlannedStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Re-evaluates all required attestation gates for an operation cell and updates its status to blocked or ready based on current gate attestations.
   */
  export interface Params {
    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly cellType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly missingGateCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly plannedEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly plannedStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-evaluates all required attestation gates for an operation cell and updates its status to blocked or ready based on current gate attestations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateCellReadiness.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateCellReadiness.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-evaluates all required attestation gates for an operation cell and updates its status to blocked or ready based on current gate attestations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"string">} cellType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [effectCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [facilityId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [missingGateCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} plannedStart
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCellReadiness extends ActionDefinition<evaluateCellReadiness.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCellReadiness';
    description: 'Re-evaluates all required attestation gates for an operation cell and updates its status to blocked or ready based on current gate attestations.';
    displayName: 'Evaluate Cell Readiness';
    modifiedEntities: {
      OperationCell: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateCellReadiness.ParamsDefinition;
    rid: 'ri.action.evaluate-cell-readiness';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-cell-readiness';

    signatures: evaluateCellReadiness.Signatures;
  };
  apiName: 'evaluateCellReadiness';
  type: 'action';
  unsanitizedApiName: 'evaluate-cell-readiness';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateCellReadiness: evaluateCellReadiness = {
  apiName: 'evaluateCellReadiness',
  type: 'action',
  unsanitizedApiName: 'evaluate-cell-readiness',
  osdkMetadata: $osdkMetadata,
};
