import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reserveFacilityCapacity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coolingKw: {
      displayName: 'CoolingKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    powerKw: {
      displayName: 'PowerKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rackCount: {
      displayName: 'RackCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reservedFrom: {
      displayName: 'ReservedFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reservedTo: {
      displayName: 'ReservedTo';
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
   * Create a new capacity reservation within a facility for rack, power, and cooling resources.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coolingKw: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly powerKw: ActionParam.PrimitiveType<'double'>;

    readonly rackCount: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reservedFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reservedTo?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new capacity reservation within a facility for rack, power, and cooling resources.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reserveFacilityCapacity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reserveFacilityCapacity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new capacity reservation within a facility for rack, power, and cooling resources.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} coolingKw
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} powerKw
 * @param {ActionParam.PrimitiveType<"integer">} rackCount
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reservedFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reservedTo]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reserveFacilityCapacity extends ActionDefinition<reserveFacilityCapacity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reserveFacilityCapacity';
    description: 'Create a new capacity reservation within a facility for rack, power, and cooling resources.';
    displayName: 'Reserve Facility Capacity';
    modifiedEntities: {
      CapacityReservation: {
        created: true;
        modified: false;
      };
    };
    parameters: reserveFacilityCapacity.ParamsDefinition;
    rid: 'ri.action.reserve-facility-capacity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reserve-facility-capacity';

    signatures: reserveFacilityCapacity.Signatures;
  };
  apiName: 'reserveFacilityCapacity';
  type: 'action';
  unsanitizedApiName: 'reserve-facility-capacity';
  osdkMetadata: typeof $osdkMetadata;
}

export const reserveFacilityCapacity: reserveFacilityCapacity = {
  apiName: 'reserveFacilityCapacity',
  type: 'action',
  unsanitizedApiName: 'reserve-facility-capacity',
  osdkMetadata: $osdkMetadata,
};
