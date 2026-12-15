import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Jurisdiction } from './Jurisdiction.js';
import type { EligibilitySignal } from './EligibilitySignal.js';
import type { RequiredDocument } from './RequiredDocument.js';
import type { PreFilingStep } from './PreFilingStep.js';
import type { MemberFilingPlan } from './MemberFilingPlan.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FilingProcedure {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedDurationDays'
    | 'executionMode'
    | 'filingFeeAmount'
    | 'governanceStatus'
    | 'procedureCode'
    | 'procedureDescription'
    | 'procedureName'
    | 'requiresPreFilingStep'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly eligibilitySignals: EligibilitySignal.ObjectSet;
    readonly filingPlans: $SingleLinkAccessor<MemberFilingPlan>;
    readonly jurisdiction: $SingleLinkAccessor<Jurisdiction>;
    readonly preFilingSteps: PreFilingStep.ObjectSet;
    readonly requiredDocuments: RequiredDocument.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationDays'
     */
    readonly estimatedDurationDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingFeeAmount'
     */
    readonly filingFeeAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcedureCode'
     */
    readonly procedureCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcedureDescription'
     */
    readonly procedureDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcedureName'
     */
    readonly procedureName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresPreFilingStep'
     */
    readonly requiresPreFilingStep: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FilingProcedure, FilingProcedure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FilingProcedure.Props = keyof FilingProcedure.Props,
  > = $Osdk.Instance<FilingProcedure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FilingProcedure.Props = keyof FilingProcedure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FilingProcedure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FilingProcedure';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FilingProcedure.ObjectSet;
    props: FilingProcedure.Props;
    linksType: FilingProcedure.Links;
    strictProps: FilingProcedure.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FilingProcedure';
    description: 'A specific insolvency filing procedure within a jurisdiction, such as personal bankruptcy, personal rehabilitation, or consumer insolvency.';
    displayName: 'Filing Procedure';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      eligibilitySignals: $ObjectMetadata.Link<EligibilitySignal, true>;
      filingPlans: $ObjectMetadata.Link<MemberFilingPlan, false>;
      jurisdiction: $ObjectMetadata.Link<Jurisdiction, false>;
      preFilingSteps: $ObjectMetadata.Link<PreFilingStep, true>;
      requiredDocuments: $ObjectMetadata.Link<RequiredDocument, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationDays'
       */
      estimatedDurationDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingFeeAmount'
       */
      filingFeeAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureCode'
       */
      procedureCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureDescription'
       */
      procedureDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureName'
       */
      procedureName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresPreFilingStep'
       */
      requiresPreFilingStep: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FilingProcedure';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FilingProcedure = {
  type: 'object',
  apiName: 'FilingProcedure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FilingProcedure',
  },
} satisfies FilingProcedure & { internalDoNotUseMetadata: { rid: string } } as FilingProcedure;
