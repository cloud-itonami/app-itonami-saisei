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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Defines a new formal insolvency filing procedure within a jurisdiction, including execution mode and scope.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly procedureCode: ActionParam.PrimitiveType<'string'>;

    readonly procedureDescription: ActionParam.PrimitiveType<'string'>;

    readonly procedureName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Defines a new formal insolvency filing procedure within a jurisdiction, including execution mode and scope.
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
 * Defines a new formal insolvency filing procedure within a jurisdiction, including execution mode and scope.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} procedureCode
 * @param {ActionParam.PrimitiveType<"string">} procedureDescription
 * @param {ActionParam.PrimitiveType<"string">} procedureName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface defineFilingProcedure extends ActionDefinition<defineFilingProcedure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'defineFilingProcedure';
    description: 'Defines a new formal insolvency filing procedure within a jurisdiction, including execution mode and scope.';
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
