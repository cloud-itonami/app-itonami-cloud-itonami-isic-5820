import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advancePipelineStage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closedAt: {
      displayName: 'ClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dealName: {
      displayName: 'DealName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dealValue: {
      displayName: 'DealValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    discountPercent: {
      displayName: 'DiscountPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConvertible: {
      displayName: 'IsConvertible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pipelineStage: {
      displayName: 'PipelineStage';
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
   * Transitions a deal to the next pipeline stage after validating stage-sequence validity and double-close prevention via the SubscriptionGovernor.
   */
  export interface Params {
    readonly closedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dealName: ActionParam.PrimitiveType<'string'>;

    readonly dealValue: ActionParam.PrimitiveType<'double'>;

    readonly discountPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConvertible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pipelineStage: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a deal to the next pipeline stage after validating stage-sequence validity and double-close prevention via the SubscriptionGovernor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advancePipelineStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advancePipelineStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a deal to the next pipeline stage after validating stage-sequence validity and double-close prevention via the SubscriptionGovernor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [closedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dealName
 * @param {ActionParam.PrimitiveType<"double">} dealValue
 * @param {ActionParam.PrimitiveType<"double">} [discountPercent]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConvertible]
 * @param {ActionParam.PrimitiveType<"string">} pipelineStage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advancePipelineStage extends ActionDefinition<advancePipelineStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advancePipelineStage';
    description: 'Transitions a deal to the next pipeline stage after validating stage-sequence validity and double-close prevention via the SubscriptionGovernor.';
    displayName: 'Advance Pipeline Stage';
    modifiedEntities: {
      SalesOpportunity: {
        created: true;
        modified: false;
      };
    };
    parameters: advancePipelineStage.ParamsDefinition;
    rid: 'ri.action.advance-pipeline-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-pipeline-stage';

    signatures: advancePipelineStage.Signatures;
  };
  apiName: 'advancePipelineStage';
  type: 'action';
  unsanitizedApiName: 'advance-pipeline-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const advancePipelineStage: advancePipelineStage = {
  apiName: 'advancePipelineStage',
  type: 'action',
  unsanitizedApiName: 'advance-pipeline-stage',
  osdkMetadata: $osdkMetadata,
};
