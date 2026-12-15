import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperationCell } from './OperationCell.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CapacityReservation {
  export type PropertyKeys =
    | 'cellId'
    | 'coolingKw'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isConfirmed'
    | 'powerKw'
    | 'rackCount'
    | 'reservationEnd'
    | 'reservationId'
    | 'reservationStart'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly reservedByCells: $SingleLinkAccessor<OperationCell>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoolingKw'
     */
    readonly coolingKw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConfirmed'
     */
    readonly isConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PowerKw'
     */
    readonly powerKw: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RackCount'
     */
    readonly rackCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReservationEnd'
     */
    readonly reservationEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReservationId'
     */
    readonly reservationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReservationStart'
     */
    readonly reservationStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CapacityReservation, CapacityReservation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapacityReservation.Props = keyof CapacityReservation.Props,
  > = $Osdk.Instance<CapacityReservation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapacityReservation.Props = keyof CapacityReservation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CapacityReservation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CapacityReservation';
  primaryKeyApiName: 'reservationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CapacityReservation.ObjectSet;
    props: CapacityReservation.Props;
    linksType: CapacityReservation.Links;
    strictProps: CapacityReservation.StrictProps;
    requiredProps: 'reservationId';
    apiName: 'CapacityReservation';
    description: 'A reservation of rack, power, or cooling resources within a facility for a planned operation.';
    displayName: 'Capacity Reservation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      reservedByCells: $ObjectMetadata.Link<OperationCell, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reservationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoolingKw'
       */
      coolingKw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConfirmed'
       */
      isConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PowerKw'
       */
      powerKw: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RackCount'
       */
      rackCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReservationEnd'
       */
      reservationEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReservationId'
       */
      reservationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReservationStart'
       */
      reservationStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CapacityReservation';
    status: 'ACTIVE';
    titleProperty: 'reservationId';
    type: 'object';
    visibility: undefined;
  };
}

export const CapacityReservation = {
  type: 'object',
  apiName: 'CapacityReservation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reservationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CapacityReservation',
  },
} satisfies CapacityReservation & { internalDoNotUseMetadata: { rid: string } } as CapacityReservation;
