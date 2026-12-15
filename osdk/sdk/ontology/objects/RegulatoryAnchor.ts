import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CompliancePathway } from './CompliancePathway.js';
import type { CitationCatalogEntry } from './CitationCatalogEntry.js';
import type { VerificationRun } from './VerificationRun.js';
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

export namespace RegulatoryAnchor {
  export type PropertyKeys =
    | 'anchorId'
    | 'cfrTitle'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAbsenceVerified'
    | 'lastVerifiedAt'
    | 'occurrenceCount'
    | 'pathwayId'
    | 'quotedSpan'
    | 'runId'
    | 'sectionLabel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly catalogEntries: CitationCatalogEntry.ObjectSet;
    readonly pathways: $SingleLinkAccessor<CompliancePathway>;
    readonly runs: $SingleLinkAccessor<VerificationRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnchorId'
     */
    readonly anchorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CfrTitle'
     */
    readonly cfrTitle: $PropType['integer'] | undefined;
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
     *   display name: 'IsAbsenceVerified'
     */
    readonly isAbsenceVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerifiedAt'
     */
    readonly lastVerifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccurrenceCount'
     */
    readonly occurrenceCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PathwayId'
     */
    readonly pathwayId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuotedSpan'
     */
    readonly quotedSpan: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectionLabel'
     */
    readonly sectionLabel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegulatoryAnchor, RegulatoryAnchor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryAnchor.Props = keyof RegulatoryAnchor.Props,
  > = $Osdk.Instance<RegulatoryAnchor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryAnchor.Props = keyof RegulatoryAnchor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryAnchor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryAnchor';
  primaryKeyApiName: 'anchorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryAnchor.ObjectSet;
    props: RegulatoryAnchor.Props;
    linksType: RegulatoryAnchor.Links;
    strictProps: RegulatoryAnchor.StrictProps;
    requiredProps: 'anchorId';
    apiName: 'RegulatoryAnchor';
    description: 'A verified citation point within CFR titles 2, 17, or 48, carrying byte-exact quoted spans and occurrence counts from the eCFR versioner API.';
    displayName: 'Regulatory Anchor';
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
      catalogEntries: $ObjectMetadata.Link<CitationCatalogEntry, true>;
      pathways: $ObjectMetadata.Link<CompliancePathway, false>;
      runs: $ObjectMetadata.Link<VerificationRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'anchorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnchorId'
       */
      anchorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CfrTitle'
       */
      cfrTitle: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsAbsenceVerified'
       */
      isAbsenceVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerifiedAt'
       */
      lastVerifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccurrenceCount'
       */
      occurrenceCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PathwayId'
       */
      pathwayId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuotedSpan'
       */
      quotedSpan: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionLabel'
       */
      sectionLabel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RegulatoryAnchor';
    status: 'ACTIVE';
    titleProperty: 'anchorId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryAnchor = {
  type: 'object',
  apiName: 'RegulatoryAnchor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'anchorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryAnchor',
  },
} satisfies RegulatoryAnchor & { internalDoNotUseMetadata: { rid: string } } as RegulatoryAnchor;
