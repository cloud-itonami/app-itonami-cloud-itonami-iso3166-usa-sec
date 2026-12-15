import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace composeCompliancePathway {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isPubliclyAvailable: {
      displayName: 'IsPubliclyAvailable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    objectiveDescription: {
      displayName: 'ObjectiveDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pathwayId: {
      displayName: 'PathwayId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pathwayName: {
      displayName: 'PathwayName';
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
   * Create a new compliance pathway by linking regulatory anchors into a navigable sequence.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPubliclyAvailable: ActionParam.PrimitiveType<'boolean'>;

    readonly objectiveDescription: ActionParam.PrimitiveType<'string'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly pathwayId: ActionParam.PrimitiveType<'string'>;

    readonly pathwayName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new compliance pathway by linking regulatory anchors into a navigable sequence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: composeCompliancePathway.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<composeCompliancePathway.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new compliance pathway by linking regulatory anchors into a navigable sequence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPubliclyAvailable
 * @param {ActionParam.PrimitiveType<"string">} objectiveDescription
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} pathwayId
 * @param {ActionParam.PrimitiveType<"string">} pathwayName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface composeCompliancePathway extends ActionDefinition<composeCompliancePathway.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'composeCompliancePathway';
    description: 'Create a new compliance pathway by linking regulatory anchors into a navigable sequence.';
    displayName: 'Compose Compliance Pathway';
    modifiedEntities: {
      CompliancePathway: {
        created: true;
        modified: false;
      };
    };
    parameters: composeCompliancePathway.ParamsDefinition;
    rid: 'ri.action.compose-compliance-pathway';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compose-compliance-pathway';

    signatures: composeCompliancePathway.Signatures;
  };
  apiName: 'composeCompliancePathway';
  type: 'action';
  unsanitizedApiName: 'compose-compliance-pathway';
  osdkMetadata: typeof $osdkMetadata;
}

export const composeCompliancePathway: composeCompliancePathway = {
  apiName: 'composeCompliancePathway',
  type: 'action',
  unsanitizedApiName: 'compose-compliance-pathway',
  osdkMetadata: $osdkMetadata,
};
