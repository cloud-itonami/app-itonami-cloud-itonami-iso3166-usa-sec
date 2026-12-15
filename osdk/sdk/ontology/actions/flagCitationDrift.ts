import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagCitationDrift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorId: {
      displayName: 'AnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    byteExactMatch: {
      displayName: 'ByteExactMatch';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    entryId: {
      displayName: 'EntryId';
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
    findingType: {
      displayName: 'FindingType';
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
    sourceUrl: {
      displayName: 'SourceUrl';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Mark a catalog entry as drifted when verification detects a mismatch against live source text.
   */
  export interface Params {
    readonly anchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly byteExactMatch: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a catalog entry as drifted when verification detects a mismatch against live source text.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagCitationDrift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagCitationDrift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a catalog entry as drifted when verification detects a mismatch against live source text.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [anchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} byteExactMatch
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findingType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface flagCitationDrift extends ActionDefinition<flagCitationDrift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagCitationDrift';
    description: 'Mark a catalog entry as drifted when verification detects a mismatch against live source text.';
    displayName: 'Flag Citation Drift';
    modifiedEntities: {
      CitationCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: flagCitationDrift.ParamsDefinition;
    rid: 'ri.action.flag-citation-drift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-citation-drift';

    signatures: flagCitationDrift.Signatures;
  };
  apiName: 'flagCitationDrift';
  type: 'action';
  unsanitizedApiName: 'flag-citation-drift';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagCitationDrift: flagCitationDrift = {
  apiName: 'flagCitationDrift',
  type: 'action',
  unsanitizedApiName: 'flag-citation-drift',
  osdkMetadata: $osdkMetadata,
};
