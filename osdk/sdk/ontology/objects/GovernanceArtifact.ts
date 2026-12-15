import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CompliancePathway } from './CompliancePathway.js';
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

export namespace GovernanceArtifact {
  export type PropertyKeys =
    | 'artifactId'
    | 'artifactType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'filePath'
    | 'governanceStatus'
    | 'lastModifiedAt'
    | 'licenseIdentifier'
    | 'pathwayId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly pathways: $SingleLinkAccessor<CompliancePathway>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ArtifactType'
     */
    readonly artifactType: $PropType['string'] | undefined;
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
     *   display name: 'FilePath'
     */
    readonly filePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseIdentifier'
     */
    readonly licenseIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PathwayId'
     */
    readonly pathwayId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GovernanceArtifact, GovernanceArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceArtifact.Props = keyof GovernanceArtifact.Props,
  > = $Osdk.Instance<GovernanceArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceArtifact.Props = keyof GovernanceArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernanceArtifact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernanceArtifact';
  primaryKeyApiName: 'artifactId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernanceArtifact.ObjectSet;
    props: GovernanceArtifact.Props;
    linksType: GovernanceArtifact.Links;
    strictProps: GovernanceArtifact.StrictProps;
    requiredProps: 'artifactId';
    apiName: 'GovernanceArtifact';
    description: 'A governance document or policy artifact within the blueprint, such as GOVERNANCE.md, SECURITY.md, or CODE_OF_CONDUCT.md.';
    displayName: 'Governance Artifact';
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
      pathways: $ObjectMetadata.Link<CompliancePathway, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'artifactId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactType'
       */
      artifactType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FilePath'
       */
      filePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseIdentifier'
       */
      licenseIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathwayId'
       */
      pathwayId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GovernanceArtifact';
    status: 'ACTIVE';
    titleProperty: 'artifactId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernanceArtifact = {
  type: 'object',
  apiName: 'GovernanceArtifact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'artifactId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernanceArtifact',
  },
} satisfies GovernanceArtifact & { internalDoNotUseMetadata: { rid: string } } as GovernanceArtifact;
