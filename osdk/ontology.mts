import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objJurisdiction = defineObject({
  apiName: "Jurisdiction",
  displayName: "Jurisdiction",
  pluralDisplayName: "Jurisdictions",
  description: "A legal jurisdiction (Japan, US, UK, Germany) with its own insolvency filing rules, fees, and discharge timelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    filingFeeAmount: dbl(),
    dischargeTimelineMonths: int(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilitySignal = defineObject({
  apiName: "EligibilitySignal",
  displayName: "Eligibility Signal",
  pluralDisplayName: "Eligibility Signals",
  description: "A disclosed eligibility signal indicating whether a member may be subject to a particular insolvency procedure — never a determination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalType: str(),
    signalValue: str(),
    isDisclosed: bool(),
    disclosedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingProcedure = defineObject({
  apiName: "FilingProcedure",
  displayName: "Filing Procedure",
  pluralDisplayName: "Filing Procedures",
  description: "A formal insolvency filing procedure (e.g., bankruptcy, personal rehabilitation) defined within a jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureCode: str(),
    procedureName: str(),
    procedureDescription: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRequiredDocument = defineObject({
  apiName: "RequiredDocument",
  displayName: "Required Document",
  pluralDisplayName: "Required Documents",
  description: "A document required as part of a filing procedure, cataloged per jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentCode: str(),
    documentName: str(),
    documentDescription: str(),
    isMandatory: bool(),
    catalogedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberFilingPlan = defineObject({
  apiName: "MemberFilingPlan",
  displayName: "Member Filing Plan",
  pluralDisplayName: "Member Filing Plans",
  description: "A member's personal plan for self-filing a debt-relief petition, tracking progress through pre-filing steps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planStatus: str(),
    progressPercent: dbl(),
    initiatedAt: ts(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPreFilingStep = defineObject({
  apiName: "PreFilingStep",
  displayName: "Pre-Filing Step",
  pluralDisplayName: "Pre-Filing Steps",
  description: "A mandatory pre-filing step that a member must complete before submitting a filing procedure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepCode: str(),
    stepName: str(),
    stepDescription: str(),
    isCompleted: bool(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJurisdictionHasProcedure = defineLink({
  apiName: "jurisdictionHasProcedure",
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
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureRequiresDocument = defineLink({
  apiName: "procedureRequiresDocument",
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
      apiName: "procedures",
      displayName: "procedures",
      pluralDisplayName: "procedures",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberPlanUsesProcedure = defineLink({
  apiName: "memberPlanUsesProcedure",
  one: {
    object: objMemberFilingPlan,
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
      apiName: "memberPlans",
      displayName: "memberPlans",
      pluralDisplayName: "memberPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureHasPreFilingStep = defineLink({
  apiName: "procedureHasPreFilingStep",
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
      apiName: "procedures",
      displayName: "procedures",
      pluralDisplayName: "procedures",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionEligibilitySignal = defineLink({
  apiName: "jurisdictionEligibilitySignal",
  one: {
    object: objJurisdiction,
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
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "saiseiDebtReliefRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "saiseiDebtReliefRegistryGovernedRecords",
      displayName: "saiseiDebtReliefRegistryGovernedRecords",
      pluralDisplayName: "saiseiDebtReliefRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdiction,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "saiseiDebtReliefRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "saiseiDebtReliefRegistryDomainItems",
      displayName: "saiseiDebtReliefRegistryDomainItems",
      pluralDisplayName: "saiseiDebtReliefRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdiction,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterJurisdiction = defineCreateObjectAction({
  objectType: objJurisdiction,
  apiName: "register-jurisdiction",
  displayName: "Register Jurisdiction",
  description: "Registers a new legal jurisdiction into the filing registry with its fees, discharge timelines, and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    filingFeeAmount: reqDbl(),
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
  description: "Defines a new formal insolvency filing procedure within a jurisdiction, including execution mode and scope.",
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

export const actionCatalogRequiredDocument = defineCreateObjectAction({
  objectType: objRequiredDocument,
  apiName: "catalog-required-document",
  displayName: "Catalog Required Document",
  description: "Catalogs a mandatory or optional document required for a filing procedure.",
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
  description: "Initiates a member's personal self-filing plan for a debt-relief petition, linking to the chosen procedure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    progressPercent: reqDbl(),
    initiatedAt: reqTs(),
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
  description: "Updates the progress percentage and status of a member's filing plan as they complete pre-filing steps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planStatus: reqStr(),
    progressPercent: reqDbl(),
    initiatedAt: reqTs(),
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
  description: "Discloses an eligibility signal to a member without making a determination of eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    signalValue: reqStr(),
    isDisclosed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
