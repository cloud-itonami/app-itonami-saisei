import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-saisei under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objJurisdiction = defineObject({
  apiName: "Jurisdiction",
  displayName: "Jurisdiction",
  pluralDisplayName: "Jurisdictions",
  description: "A legal jurisdiction (Japan, US, UK, Germany) with its own insolvency framework, filing rules, and discharge timelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    insolvencyFramework: str(),
    dischargeTimelineMonths: int(),
    isActive: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingProcedure = defineObject({
  apiName: "FilingProcedure",
  displayName: "Filing Procedure",
  pluralDisplayName: "Filing Procedures",
  description: "A specific insolvency filing procedure within a jurisdiction, such as personal bankruptcy, personal rehabilitation, or consumer insolvency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureCode: str(),
    procedureName: str(),
    procedureDescription: str(),
    filingFeeAmount: dbl(),
    estimatedDurationDays: int(),
    requiresPreFilingStep: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilitySignal = defineObject({
  apiName: "EligibilitySignal",
  displayName: "Eligibility Signal",
  pluralDisplayName: "Eligibility Signals",
  description: "A disclosed eligibility signal indicating whether a member may be eligible for a specific filing procedure — never a determination of eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalCode: str(),
    signalDescription: str(),
    signalCategory: str(),
    thresholdValue: dbl(),
    isBlocking: bool(),
    disclosureLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRequiredDocument = defineObject({
  apiName: "RequiredDocument",
  displayName: "Required Document",
  pluralDisplayName: "Required Documents",
  description: "A document required for a filing procedure, including its format, language, and whether it is a pre-filing prerequisite.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentCode: str(),
    documentName: str(),
    documentDescription: str(),
    requiredFormat: str(),
    isPreFilingRequired: bool(),
    languageCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreFilingStep = defineObject({
  apiName: "PreFilingStep",
  displayName: "Pre-Filing Step",
  pluralDisplayName: "Pre-Filing Steps",
  description: "A mandatory pre-filing step that must be completed before a filing procedure can be initiated, such as an außergerichtlicher Einigungsversuch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepCode: str(),
    stepName: str(),
    stepDescription: str(),
    estimatedDurationDays: int(),
    isBlocking: bool(),
    legalBasisReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberFilingPlan = defineObject({
  apiName: "MemberFilingPlan",
  displayName: "Member Filing Plan",
  pluralDisplayName: "Member Filing Plans",
  description: "A member's self-assembled filing plan for a specific jurisdiction and procedure, tracking progress through required steps and documents.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planStatus: str(),
    targetProcedureCode: str(),
    targetJurisdictionCode: str(),
    stepsCompletedCount: int(),
    documentsObtainedCount: int(),
    lastUpdatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJurisdictionProcedures = defineLink({
  apiName: "jurisdictionProcedures",
  one: {
    object: objJurisdiction,
    metadata: {
      apiName: "procedures",
      displayName: "procedures",
      pluralDisplayName: "procedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingProcedure,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureEligibilitySignals = defineLink({
  apiName: "procedureEligibilitySignals",
  one: {
    object: objFilingProcedure,
    metadata: {
      apiName: "eligibilitySignals",
      displayName: "eligibilitySignals",
      pluralDisplayName: "eligibilitySignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilitySignal,
    metadata: {
      apiName: "procedure",
      displayName: "procedure",
      pluralDisplayName: "procedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureRequiredDocuments = defineLink({
  apiName: "procedureRequiredDocuments",
  one: {
    object: objFilingProcedure,
    metadata: {
      apiName: "requiredDocuments",
      displayName: "requiredDocuments",
      pluralDisplayName: "requiredDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRequiredDocument,
    metadata: {
      apiName: "procedure",
      displayName: "procedure",
      pluralDisplayName: "procedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedurePreFilingSteps = defineLink({
  apiName: "procedurePreFilingSteps",
  one: {
    object: objFilingProcedure,
    metadata: {
      apiName: "preFilingSteps",
      displayName: "preFilingSteps",
      pluralDisplayName: "preFilingSteps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreFilingStep,
    metadata: {
      apiName: "procedure",
      displayName: "procedure",
      pluralDisplayName: "procedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberPlanTargetsProcedure = defineLink({
  apiName: "memberPlanTargetsProcedure",
  one: {
    object: objMemberFilingPlan,
    metadata: {
      apiName: "targetProcedures",
      displayName: "targetProcedures",
      pluralDisplayName: "targetProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingProcedure,
    metadata: {
      apiName: "filingPlans",
      displayName: "filingPlans",
      pluralDisplayName: "filingPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterJurisdiction = defineCreateObjectAction({
  objectType: objJurisdiction,
  apiName: "register-jurisdiction",
  displayName: "Register Jurisdiction",
  description: "Register a new jurisdiction into the debt-relief filing registry with its insolvency framework and discharge timeline parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    insolvencyFramework: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDefineFilingProcedure = defineCreateObjectAction({
  objectType: objFilingProcedure,
  apiName: "define-filing-procedure",
  displayName: "Define Filing Procedure",
  description: "Create or update a filing procedure record within a jurisdiction, including fees, duration, and pre-filing requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    procedureCode: reqStr(),
    procedureName: reqStr(),
    procedureDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDiscloseEligibilitySignal = defineCreateObjectAction({
  objectType: objEligibilitySignal,
  apiName: "disclose-eligibility-signal",
  displayName: "Disclose Eligibility Signal",
  description: "Record a disclosed eligibility signal for a procedure — a non-adjudicating informational signal, never a determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalCode: reqStr(),
    signalDescription: reqStr(),
    signalCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogRequiredDocument = defineCreateObjectAction({
  objectType: objRequiredDocument,
  apiName: "catalog-required-document",
  displayName: "Catalog Required Document",
  description: "Add or update a required document entry for a filing procedure, specifying format, language, and pre-filing necessity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentCode: reqStr(),
    documentName: reqStr(),
    documentDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateMemberFilingPlan = defineCreateObjectAction({
  objectType: objMemberFilingPlan,
  apiName: "initiate-member-filing-plan",
  displayName: "Initiate Member Filing Plan",
  description: "Create a new self-assembled filing plan for a member targeting a specific jurisdiction and procedure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    targetProcedureCode: reqStr(),
    targetJurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateFilingPlanProgress = defineCreateObjectAction({
  objectType: objMemberFilingPlan,
  apiName: "update-filing-plan-progress",
  displayName: "Update Filing Plan Progress",
  description: "Update the progress counters and status of an existing member filing plan as steps and documents are completed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    targetProcedureCode: reqStr(),
    targetJurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
