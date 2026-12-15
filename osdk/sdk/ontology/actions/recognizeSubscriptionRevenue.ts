import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recognizeSubscriptionRevenue {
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
    isReversed: {
      displayName: 'IsReversed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recognitionPeriodEnd: {
      displayName: 'RecognitionPeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recognitionPeriodStart: {
      displayName: 'RecognitionPeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    recognizedAmount: {
      displayName: 'RecognizedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a straight-line ASC 606 / IFRS 15 revenue recognition entry for the current subscription period.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recognitionPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly recognitionPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly recognizedAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a straight-line ASC 606 / IFRS 15 revenue recognition entry for the current subscription period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recognizeSubscriptionRevenue.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recognizeSubscriptionRevenue.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a straight-line ASC 606 / IFRS 15 revenue recognition entry for the current subscription period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversed]
 * @param {ActionParam.PrimitiveType<"timestamp">} recognitionPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} recognitionPeriodStart
 * @param {ActionParam.PrimitiveType<"double">} recognizedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recognizeSubscriptionRevenue extends ActionDefinition<recognizeSubscriptionRevenue.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recognizeSubscriptionRevenue';
    description: 'Creates a straight-line ASC 606 / IFRS 15 revenue recognition entry for the current subscription period.';
    displayName: 'Recognize Subscription Revenue';
    modifiedEntities: {
      RevenueRecognitionEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recognizeSubscriptionRevenue.ParamsDefinition;
    rid: 'ri.action.recognize-subscription-revenue';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recognize-subscription-revenue';

    signatures: recognizeSubscriptionRevenue.Signatures;
  };
  apiName: 'recognizeSubscriptionRevenue';
  type: 'action';
  unsanitizedApiName: 'recognize-subscription-revenue';
  osdkMetadata: typeof $osdkMetadata;
}

export const recognizeSubscriptionRevenue: recognizeSubscriptionRevenue = {
  apiName: 'recognizeSubscriptionRevenue',
  type: 'action',
  unsanitizedApiName: 'recognize-subscription-revenue',
  osdkMetadata: $osdkMetadata,
};
