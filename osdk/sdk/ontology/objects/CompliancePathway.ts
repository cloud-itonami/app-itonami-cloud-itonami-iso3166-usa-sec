import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryAnchor } from './RegulatoryAnchor.js';
import type { OperatorProfile } from './OperatorProfile.js';
import type { GovernanceArtifact } from './GovernanceArtifact.js';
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

export namespace CompliancePathway {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPubliclyAvailable'
    | 'objectiveDescription'
    | 'operatorId'
    | 'pathwayId'
    | 'pathwayName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly anchors: RegulatoryAnchor.ObjectSet;
    readonly governanceArtifacts: GovernanceArtifact.ObjectSet;
    readonly operators: $SingleLinkAccessor<OperatorProfile>;
  }

  export interface Props {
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
     *   display name: 'IsPubliclyAvailable'
     */
    readonly isPubliclyAvailable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObjectiveDescription'
     */
    readonly objectiveDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PathwayId'
     */
    readonly pathwayId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PathwayName'
     */
    readonly pathwayName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CompliancePathway, CompliancePathway.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CompliancePathway.Props = keyof CompliancePathway.Props,
  > = $Osdk.Instance<CompliancePathway, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CompliancePathway.Props = keyof CompliancePathway.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CompliancePathway extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CompliancePathway';
  primaryKeyApiName: 'pathwayId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CompliancePathway.ObjectSet;
    props: CompliancePathway.Props;
    linksType: CompliancePathway.Links;
    strictProps: CompliancePathway.StrictProps;
    requiredProps: 'pathwayId';
    apiName: 'CompliancePathway';
    description: 'A navigable sequence of regulatory anchors and obligations for a specific compliance objective within SEC jurisdiction.';
    displayName: 'Compliance Pathway';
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
      anchors: $ObjectMetadata.Link<RegulatoryAnchor, true>;
      governanceArtifacts: $ObjectMetadata.Link<GovernanceArtifact, true>;
      operators: $ObjectMetadata.Link<OperatorProfile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pathwayId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsPubliclyAvailable'
       */
      isPubliclyAvailable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObjectiveDescription'
       */
      objectiveDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathwayId'
       */
      pathwayId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathwayName'
       */
      pathwayName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CompliancePathway';
    status: 'ACTIVE';
    titleProperty: 'pathwayId';
    type: 'object';
    visibility: undefined;
  };
}

export const CompliancePathway = {
  type: 'object',
  apiName: 'CompliancePathway',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pathwayId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CompliancePathway',
  },
} satisfies CompliancePathway & { internalDoNotUseMetadata: { rid: string } } as CompliancePathway;
