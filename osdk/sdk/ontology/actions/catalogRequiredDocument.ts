import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogRequiredDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentCode: {
      displayName: 'DocumentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentDescription: {
      displayName: 'DocumentDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentName: {
      displayName: 'DocumentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPreFilingRequired: {
      displayName: 'IsPreFilingRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    languageCode: {
      displayName: 'LanguageCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiredFormat: {
      displayName: 'RequiredFormat';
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
   * Add or update a required document entry for a filing procedure, specifying format, language, and pre-filing necessity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentCode: ActionParam.PrimitiveType<'string'>;

    readonly documentDescription: ActionParam.PrimitiveType<'string'>;

    readonly documentName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPreFilingRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly languageCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiredFormat?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add or update a required document entry for a filing procedure, specifying format, language, and pre-filing necessity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogRequiredDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogRequiredDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add or update a required document entry for a filing procedure, specifying format, language, and pre-filing necessity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentCode
 * @param {ActionParam.PrimitiveType<"string">} documentDescription
 * @param {ActionParam.PrimitiveType<"string">} documentName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPreFilingRequired]
 * @param {ActionParam.PrimitiveType<"string">} [languageCode]
 * @param {ActionParam.PrimitiveType<"string">} [requiredFormat]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogRequiredDocument extends ActionDefinition<catalogRequiredDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogRequiredDocument';
    description: 'Add or update a required document entry for a filing procedure, specifying format, language, and pre-filing necessity.';
    displayName: 'Catalog Required Document';
    modifiedEntities: {
      RequiredDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogRequiredDocument.ParamsDefinition;
    rid: 'ri.action.catalog-required-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-required-document';

    signatures: catalogRequiredDocument.Signatures;
  };
  apiName: 'catalogRequiredDocument';
  type: 'action';
  unsanitizedApiName: 'catalog-required-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogRequiredDocument: catalogRequiredDocument = {
  apiName: 'catalogRequiredDocument',
  type: 'action',
  unsanitizedApiName: 'catalog-required-document',
  osdkMetadata: $osdkMetadata,
};
