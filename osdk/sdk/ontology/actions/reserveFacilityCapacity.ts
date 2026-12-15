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
    cellId: {
      displayName: 'CellId';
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
    reservationEnd: {
      displayName: 'ReservationEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reservationId: {
      displayName: 'ReservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reservationStart: {
      displayName: 'ReservationStart';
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
   * Creates a new capacity reservation within a facility for a planned operation, validating against current available resources.
   */
  export interface Params {
    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coolingKw: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly powerKw: ActionParam.PrimitiveType<'double'>;

    readonly rackCount: ActionParam.PrimitiveType<'integer'>;

    readonly reservationEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reservationId: ActionParam.PrimitiveType<'string'>;

    readonly reservationStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new capacity reservation within a facility for a planned operation, validating against current available resources.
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
 * Creates a new capacity reservation within a facility for a planned operation, validating against current available resources.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"double">} coolingKw
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"double">} powerKw
 * @param {ActionParam.PrimitiveType<"integer">} rackCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [reservationEnd]
 * @param {ActionParam.PrimitiveType<"string">} reservationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [reservationStart]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reserveFacilityCapacity extends ActionDefinition<reserveFacilityCapacity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reserveFacilityCapacity';
    description: 'Creates a new capacity reservation within a facility for a planned operation, validating against current available resources.';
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
