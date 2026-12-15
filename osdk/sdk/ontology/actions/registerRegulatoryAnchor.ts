import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRegulatoryAnchor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorId: {
      displayName: 'AnchorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrTitle: {
      displayName: 'CfrTitle';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isAbsenceVerified: {
      displayName: 'IsAbsenceVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    occurrenceCount: {
      displayName: 'OccurrenceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    pathwayId: {
      displayName: 'PathwayId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quotedSpan: {
      displayName: 'QuotedSpan';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sectionLabel: {
      displayName: 'SectionLabel';
      multiplicity: false;
      nullable: false;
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
   * Register a new verified regulatory anchor from the eCFR versioner API with byte-exact quoted spans.
   */
  export interface Params {
    readonly anchorId: ActionParam.PrimitiveType<'string'>;

    readonly cfrTitle: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAbsenceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly occurrenceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly pathwayId?: ActionParam.PrimitiveType<'string'> | null;

    readonly quotedSpan: ActionParam.PrimitiveType<'string'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sectionLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new verified regulatory anchor from the eCFR versioner API with byte-exact quoted spans.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRegulatoryAnchor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRegulatoryAnchor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new verified regulatory anchor from the eCFR versioner API with byte-exact quoted spans.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} anchorId
 * @param {ActionParam.PrimitiveType<"integer">} cfrTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAbsenceVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [occurrenceCount]
 * @param {ActionParam.PrimitiveType<"string">} [pathwayId]
 * @param {ActionParam.PrimitiveType<"string">} quotedSpan
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"string">} sectionLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRegulatoryAnchor extends ActionDefinition<registerRegulatoryAnchor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRegulatoryAnchor';
    description: 'Register a new verified regulatory anchor from the eCFR versioner API with byte-exact quoted spans.';
    displayName: 'Register Regulatory Anchor';
    modifiedEntities: {
      RegulatoryAnchor: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRegulatoryAnchor.ParamsDefinition;
    rid: 'ri.action.register-regulatory-anchor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-regulatory-anchor';

    signatures: registerRegulatoryAnchor.Signatures;
  };
  apiName: 'registerRegulatoryAnchor';
  type: 'action';
  unsanitizedApiName: 'register-regulatory-anchor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRegulatoryAnchor: registerRegulatoryAnchor = {
  apiName: 'registerRegulatoryAnchor',
  type: 'action',
  unsanitizedApiName: 'register-regulatory-anchor',
  osdkMetadata: $osdkMetadata,
};
