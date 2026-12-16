<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-saisei — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-saisei-v1`
- **Display Name**: Saisei Debt-Relief Filing Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `saiseiDebtReliefRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `saiseiDebtReliefRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Jurisdiction` (PK: `entityId`) — A legal jurisdiction (Japan, US, UK, Germany) with its own insolvency filing rules, fees, and discharge timelines.
- `EligibilitySignal` (PK: `entityId`) — A disclosed eligibility signal indicating whether a member may be subject to a particular insolvency procedure — never a determination.
- `FilingProcedure` (PK: `entityId`) — A formal insolvency filing procedure (e.g., bankruptcy, personal rehabilitation) defined within a jurisdiction.
- `RequiredDocument` (PK: `entityId`) — A document required as part of a filing procedure, cataloged per jurisdiction.
- `MemberFilingPlan` (PK: `entityId`) — A member's personal plan for self-filing a debt-relief petition, tracking progress through pre-filing steps.
- `PreFilingStep` (PK: `entityId`) — A mandatory pre-filing step that a member must complete before submitting a filing procedure.
