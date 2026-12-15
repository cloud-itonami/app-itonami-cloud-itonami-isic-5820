import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyDiscountAuthority {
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
   * Applies a discount to a deal after checking the rep's discount-authority limits against the requested discount percentage.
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
     * Applies a discount to a deal after checking the rep's discount-authority limits against the requested discount percentage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyDiscountAuthority.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyDiscountAuthority.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies a discount to a deal after checking the rep's discount-authority limits against the requested discount percentage.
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
export interface applyDiscountAuthority extends ActionDefinition<applyDiscountAuthority.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyDiscountAuthority';
    description: "Applies a discount to a deal after checking the rep's discount-authority limits against the requested discount percentage.";
    displayName: 'Apply Discount Authority';
    modifiedEntities: {
      SalesOpportunity: {
        created: true;
        modified: false;
      };
    };
    parameters: applyDiscountAuthority.ParamsDefinition;
    rid: 'ri.action.apply-discount-authority';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-discount-authority';

    signatures: applyDiscountAuthority.Signatures;
  };
  apiName: 'applyDiscountAuthority';
  type: 'action';
  unsanitizedApiName: 'apply-discount-authority';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyDiscountAuthority: applyDiscountAuthority = {
  apiName: 'applyDiscountAuthority',
  type: 'action',
  unsanitizedApiName: 'apply-discount-authority',
  osdkMetadata: $osdkMetadata,
};
