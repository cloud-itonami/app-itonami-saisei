import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace defineFilingProcedure {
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
    estimatedDurationDays: {
      displayName: 'EstimatedDurationDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingFeeAmount: {
      displayName: 'FilingFeeAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureCode: {
      displayName: 'ProcedureCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureDescription: {
      displayName: 'ProcedureDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureName: {
      displayName: 'ProcedureName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresPreFilingStep: {
      displayName: 'RequiresPreFilingStep';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Create or update a filing procedure record within a jurisdiction, including fees, duration, and pre-filing requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingFeeAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly procedureCode: ActionParam.PrimitiveType<'string'>;

    readonly procedureDescription: ActionParam.PrimitiveType<'string'>;

    readonly procedureName: ActionParam.PrimitiveType<'string'>;

    readonly requiresPreFilingStep?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a filing procedure record within a jurisdiction, including fees, duration, and pre-filing requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: defineFilingProcedure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<defineFilingProcedure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a filing procedure record within a jurisdiction, including fees, duration, and pre-filing requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedDurationDays]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [filingFeeAmount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} procedureCode
 * @param {ActionParam.PrimitiveType<"string">} procedureDescription
 * @param {ActionParam.PrimitiveType<"string">} procedureName
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresPreFilingStep]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface defineFilingProcedure extends ActionDefinition<defineFilingProcedure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'defineFilingProcedure';
    description: 'Create or update a filing procedure record within a jurisdiction, including fees, duration, and pre-filing requirements.';
    displayName: 'Define Filing Procedure';
    modifiedEntities: {
      FilingProcedure: {
        created: true;
        modified: false;
      };
    };
    parameters: defineFilingProcedure.ParamsDefinition;
    rid: 'ri.action.define-filing-procedure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'define-filing-procedure';

    signatures: defineFilingProcedure.Signatures;
  };
  apiName: 'defineFilingProcedure';
  type: 'action';
  unsanitizedApiName: 'define-filing-procedure';
  osdkMetadata: typeof $osdkMetadata;
}

export const defineFilingProcedure: defineFilingProcedure = {
  apiName: 'defineFilingProcedure',
  type: 'action',
  unsanitizedApiName: 'define-filing-procedure',
  osdkMetadata: $osdkMetadata,
};
