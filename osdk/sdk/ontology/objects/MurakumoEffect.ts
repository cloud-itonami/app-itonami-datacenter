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

export namespace MurakumoEffect {
  export type PropertyKeys =
    | 'cellId'
    | 'createdAt'
    | 'effectDescription'
    | 'effectId'
    | 'effectType'
    | 'egressPermitted'
    | 'executionMode'
    | 'executionOrder'
    | 'governanceStatus'
    | 'isReversible'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly originatingCells: $SingleLinkAccessor<OperationCell>;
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
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectDescription'
     */
    readonly effectDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectId'
     */
    readonly effectId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EffectType'
     */
    readonly effectType: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionOrder'
     */
    readonly executionOrder: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReversible'
     */
    readonly isReversible: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MurakumoEffect, MurakumoEffect.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoEffect.Props = keyof MurakumoEffect.Props,
  > = $Osdk.Instance<MurakumoEffect, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoEffect.Props = keyof MurakumoEffect.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MurakumoEffect extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MurakumoEffect';
  primaryKeyApiName: 'effectId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MurakumoEffect.ObjectSet;
    props: MurakumoEffect.Props;
    linksType: MurakumoEffect.Links;
    strictProps: MurakumoEffect.StrictProps;
    requiredProps: 'effectId';
    apiName: 'MurakumoEffect';
    description: 'A declared effect that would be executed if an operation cell reaches ready state.';
    displayName: 'Murakumo Effect';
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
      originatingCells: $ObjectMetadata.Link<OperationCell, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'effectId';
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
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectDescription'
       */
      effectDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectId'
       */
      effectId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectType'
       */
      effectType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionOrder'
       */
      executionOrder: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReversible'
       */
      isReversible: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.MurakumoEffect';
    status: 'ACTIVE';
    titleProperty: 'effectId';
    type: 'object';
    visibility: undefined;
  };
}

export const MurakumoEffect = {
  type: 'object',
  apiName: 'MurakumoEffect',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'effectId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MurakumoEffect',
  },
} satisfies MurakumoEffect & { internalDoNotUseMetadata: { rid: string } } as MurakumoEffect;
