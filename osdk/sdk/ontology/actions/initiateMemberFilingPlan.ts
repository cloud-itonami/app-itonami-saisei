import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateMemberFilingPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentsObtainedCount: {
      displayName: 'DocumentsObtainedCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    lastUpdatedAt: {
      displayName: 'LastUpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    planStatus: {
      displayName: 'PlanStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepsCompletedCount: {
      displayName: 'StepsCompletedCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    targetJurisdictionCode: {
      displayName: 'TargetJurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetProcedureCode: {
      displayName: 'TargetProcedureCode';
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
   * Create a new self-assembled filing plan for a member targeting a specific jurisdiction and procedure.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentsObtainedCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly planStatus: ActionParam.PrimitiveType<'string'>;

    readonly stepsCompletedCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly targetJurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly targetProcedureCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new self-assembled filing plan for a member targeting a specific jurisdiction and procedure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateMemberFilingPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateMemberFilingPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new self-assembled filing plan for a member targeting a specific jurisdiction and procedure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [documentsObtainedCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdatedAt]
 * @param {ActionParam.PrimitiveType<"string">} planStatus
 * @param {ActionParam.PrimitiveType<"integer">} [stepsCompletedCount]
 * @param {ActionParam.PrimitiveType<"string">} targetJurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} targetProcedureCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateMemberFilingPlan extends ActionDefinition<initiateMemberFilingPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateMemberFilingPlan';
    description: 'Create a new self-assembled filing plan for a member targeting a specific jurisdiction and procedure.';
    displayName: 'Initiate Member Filing Plan';
    modifiedEntities: {
      MemberFilingPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateMemberFilingPlan.ParamsDefinition;
    rid: 'ri.action.initiate-member-filing-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-member-filing-plan';

    signatures: initiateMemberFilingPlan.Signatures;
  };
  apiName: 'initiateMemberFilingPlan';
  type: 'action';
  unsanitizedApiName: 'initiate-member-filing-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateMemberFilingPlan: initiateMemberFilingPlan = {
  apiName: 'initiateMemberFilingPlan',
  type: 'action',
  unsanitizedApiName: 'initiate-member-filing-plan',
  osdkMetadata: $osdkMetadata,
};
