import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace discloseEligibilitySignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureLevel: {
      displayName: 'DisclosureLevel';
      multiplicity: false;
      nullable: true;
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
    isBlocking: {
      displayName: 'IsBlocking';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signalCategory: {
      displayName: 'SignalCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalCode: {
      displayName: 'SignalCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalDescription: {
      displayName: 'SignalDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thresholdValue: {
      displayName: 'ThresholdValue';
      multiplicity: false;
      nullable: true;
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
   * Record a disclosed eligibility signal for a procedure — a non-adjudicating informational signal, never a determination.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlocking?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signalCategory: ActionParam.PrimitiveType<'string'>;

    readonly signalCode: ActionParam.PrimitiveType<'string'>;

    readonly signalDescription: ActionParam.PrimitiveType<'string'>;

    readonly thresholdValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a disclosed eligibility signal for a procedure — a non-adjudicating informational signal, never a determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: discloseEligibilitySignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<discloseEligibilitySignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a disclosed eligibility signal for a procedure — a non-adjudicating informational signal, never a determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [disclosureLevel]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlocking]
 * @param {ActionParam.PrimitiveType<"string">} signalCategory
 * @param {ActionParam.PrimitiveType<"string">} signalCode
 * @param {ActionParam.PrimitiveType<"string">} signalDescription
 * @param {ActionParam.PrimitiveType<"double">} [thresholdValue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface discloseEligibilitySignal extends ActionDefinition<discloseEligibilitySignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'discloseEligibilitySignal';
    description: 'Record a disclosed eligibility signal for a procedure — a non-adjudicating informational signal, never a determination.';
    displayName: 'Disclose Eligibility Signal';
    modifiedEntities: {
      EligibilitySignal: {
        created: true;
        modified: false;
      };
    };
    parameters: discloseEligibilitySignal.ParamsDefinition;
    rid: 'ri.action.disclose-eligibility-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'disclose-eligibility-signal';

    signatures: discloseEligibilitySignal.Signatures;
  };
  apiName: 'discloseEligibilitySignal';
  type: 'action';
  unsanitizedApiName: 'disclose-eligibility-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const discloseEligibilitySignal: discloseEligibilitySignal = {
  apiName: 'discloseEligibilitySignal',
  type: 'action',
  unsanitizedApiName: 'disclose-eligibility-signal',
  osdkMetadata: $osdkMetadata,
};
