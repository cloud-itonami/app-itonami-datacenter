import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Facility } from './Facility.js';
import type { AttestationGate } from './AttestationGate.js';
import type { CapacityReservation } from './CapacityReservation.js';
import type { MurakumoEffect } from './MurakumoEffect.js';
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

export namespace OperationCell {
  export type PropertyKeys =
    | 'cellId'
    | 'cellType'
    | 'createdAt'
    | 'effectCount'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityId'
    | 'governanceStatus'
    | 'missingGateCount'
    | 'plannedEnd'
    | 'plannedStart'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly declaredEffects: MurakumoEffect.ObjectSet;
    readonly facility: $SingleLinkAccessor<Facility>;
    readonly requiredGates: AttestationGate.ObjectSet;
    readonly reservations: CapacityReservation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CellType'
     */
    readonly cellType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectCount'
     */
    readonly effectCount: $PropType['integer'] | undefined;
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
     *   display name: 'FacilityId'
     */
    readonly facilityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MissingGateCount'
     */
    readonly missingGateCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedEnd'
     */
    readonly plannedEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedStart'
     */
    readonly plannedStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<OperationCell, OperationCell.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OperationCell.Props = keyof OperationCell.Props,
  > = $Osdk.Instance<OperationCell, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OperationCell.Props = keyof OperationCell.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OperationCell extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OperationCell';
  primaryKeyApiName: 'cellId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OperationCell.ObjectSet;
    props: OperationCell.Props;
    linksType: OperationCell.Links;
    strictProps: OperationCell.StrictProps;
    requiredProps: 'cellId';
    apiName: 'OperationCell';
    description: 'A single planned operational action within a facility, evaluated by the Murakumo planner for readiness.';
    displayName: 'Operation Cell';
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
      declaredEffects: $ObjectMetadata.Link<MurakumoEffect, true>;
      facility: $ObjectMetadata.Link<Facility, false>;
      requiredGates: $ObjectMetadata.Link<AttestationGate, true>;
      reservations: $ObjectMetadata.Link<CapacityReservation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cellId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellType'
       */
      cellType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectCount'
       */
      effectCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'FacilityId'
       */
      facilityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MissingGateCount'
       */
      missingGateCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedEnd'
       */
      plannedEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedStart'
       */
      plannedStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.OperationCell';
    status: 'ACTIVE';
    titleProperty: 'cellId';
    type: 'object';
    visibility: undefined;
  };
}

export const OperationCell = {
  type: 'object',
  apiName: 'OperationCell',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cellId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OperationCell',
  },
} satisfies OperationCell & { internalDoNotUseMetadata: { rid: string } } as OperationCell;
