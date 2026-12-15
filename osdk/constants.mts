export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-sec" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166usaseccompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaSec" as const;
export const ONTOLOGY_DISPLAY_NAME = "SEC Financial-Disclosure Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Securities and Exchange Commission regulatory anchors across CFR titles 2, 17, and 48, enabling independent operators to compose verified compliance pathways with citation inte" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-usa-sec-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryAnchor": "anchorId",
  "CompliancePathway": "pathwayId",
  "CitationCatalogEntry": "entryId",
  "OperatorProfile": "operatorId",
  "GovernanceArtifact": "artifactId",
  "VerificationRun": "runId"
} as const;
export const ACTION_BINDINGS = {
  "register-regulatory-anchor": {
    "objectType": "RegulatoryAnchor",
    "primaryKey": "anchorId"
  },
  "initiate-verification-run": {
    "objectType": "VerificationRun",
    "primaryKey": "runId"
  },
  "compose-compliance-pathway": {
    "objectType": "CompliancePathway",
    "primaryKey": "pathwayId"
  },
  "enroll-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "operatorId"
  },
  "flag-citation-drift": {
    "objectType": "CitationCatalogEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
