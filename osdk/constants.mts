export const REPO_FULL_NAME = "cloud-itonami/app-itonami-saisei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-saisei-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.saiseidebtreliefregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSaisei" as const;
export const ONTOLOGY_DISPLAY_NAME = "Saisei Debt-Relief Filing Registry" as const;
export const ONTOLOGY_SUMMARY = "A jurisdiction-keyed registry of eligibility signals, mandatory pre-filing steps, required documents, and filing plans for a member's own formal insolvency petition across four jurisdictions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "saiseiDebtReliefRegistryToRepositoryAnchor",
    "fromObject": "Jurisdiction",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "saiseiDebtReliefRegistryToCanonicalParent",
    "fromObject": "Jurisdiction",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/saisei-debt-relief-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Jurisdiction": "entityId",
  "EligibilitySignal": "entityId",
  "FilingProcedure": "entityId",
  "RequiredDocument": "entityId",
  "MemberFilingPlan": "entityId",
  "PreFilingStep": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-jurisdiction": {
    "objectType": "Jurisdiction",
    "primaryKey": "entityId"
  },
  "define-filing-procedure": {
    "objectType": "FilingProcedure",
    "primaryKey": "entityId"
  },
  "catalog-required-document": {
    "objectType": "RequiredDocument",
    "primaryKey": "entityId"
  },
  "initiate-member-filing-plan": {
    "objectType": "MemberFilingPlan",
    "primaryKey": "entityId"
  },
  "update-filing-plan-progress": {
    "objectType": "MemberFilingPlan",
    "primaryKey": "entityId"
  },
  "disclose-eligibility-signal": {
    "objectType": "EligibilitySignal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
