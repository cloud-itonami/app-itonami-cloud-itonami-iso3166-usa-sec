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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-sec under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryAnchor = defineObject({
  apiName: "RegulatoryAnchor",
  displayName: "Regulatory Anchor",
  pluralDisplayName: "Regulatory Anchors",
  description: "A verified citation point within CFR titles 2, 17, or 48, carrying byte-exact quoted spans and occurrence counts from the eCFR versioner API.",
  primaryKeyPropertyApiName: "anchorId",
  titlePropertyApiName: "anchorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    anchorId: str(),
    cfrTitle: int(),
    sectionLabel: str(),
    quotedSpan: str(),
    occurrenceCount: int(),
    isAbsenceVerified: bool(),
    lastVerifiedAt: ts(),
    pathwayId: str(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePathway = defineObject({
  apiName: "CompliancePathway",
  displayName: "Compliance Pathway",
  pluralDisplayName: "Compliance Pathways",
  description: "A navigable sequence of regulatory anchors and obligations for a specific compliance objective within SEC jurisdiction.",
  primaryKeyPropertyApiName: "pathwayId",
  titlePropertyApiName: "pathwayId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pathwayId: str(),
    pathwayName: str(),
    objectiveDescription: str(),
    isPubliclyAvailable: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationCatalogEntry = defineObject({
  apiName: "CitationCatalogEntry",
  displayName: "Citation Catalog Entry",
  pluralDisplayName: "Citation Catalog Entrys",
  description: "A single entry in the 21-anchor citation catalog, recording the type of finding (quote, counted occurrence, or checked absence).",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    findingType: str(),
    sourceUrl: str(),
    byteExactMatch: bool(),
    verifiedAt: ts(),
    anchorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "An independent operator navigating SEC-specific public-procurement or regulatory compliance obligations.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    jurisdictionScope: str(),
    isLicensedProfessional: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceArtifact = defineObject({
  apiName: "GovernanceArtifact",
  displayName: "Governance Artifact",
  pluralDisplayName: "Governance Artifacts",
  description: "A governance document or policy artifact within the blueprint, such as GOVERNANCE.md, SECURITY.md, or CODE_OF_CONDUCT.md.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactType: str(),
    filePath: str(),
    licenseIdentifier: str(),
    lastModifiedAt: ts(),
    pathwayId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationRun = defineObject({
  apiName: "VerificationRun",
  displayName: "Verification Run",
  pluralDisplayName: "Verification Runs",
  description: "A single execution of tools/verify_citations.cljk that re-fetches all regulatory anchors and checks for drift.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    status: str(),
    anchorsChecked: int(),
    driftCount: int(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPathwayContainsAnchor = defineLink({
  apiName: "pathwayContainsAnchor",
  one: {
    object: objCompliancePathway,
    metadata: {
      apiName: "anchors",
      displayName: "anchors",
      pluralDisplayName: "anchors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "pathways",
      displayName: "pathways",
      pluralDisplayName: "pathways",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pathwayId",
});

export const linkAnchorHasCatalogEntry = defineLink({
  apiName: "anchorHasCatalogEntry",
  one: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationCatalogEntry,
    metadata: {
      apiName: "anchor",
      displayName: "anchor",
      pluralDisplayName: "anchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "anchorId",
});

export const linkOperatorFollowsPathway = defineLink({
  apiName: "operatorFollowsPathway",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "pathways",
      displayName: "pathways",
      pluralDisplayName: "pathways",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePathway,
    metadata: {
      apiName: "operators",
      displayName: "operators",
      pluralDisplayName: "operators",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkVerificationRunCoversAnchor = defineLink({
  apiName: "verificationRunCoversAnchor",
  one: {
    object: objVerificationRun,
    metadata: {
      apiName: "anchors",
      displayName: "anchors",
      pluralDisplayName: "anchors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "runs",
      displayName: "runs",
      pluralDisplayName: "runs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkPathwayGovernedByArtifact = defineLink({
  apiName: "pathwayGovernedByArtifact",
  one: {
    object: objCompliancePathway,
    metadata: {
      apiName: "governanceArtifacts",
      displayName: "governanceArtifacts",
      pluralDisplayName: "governanceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceArtifact,
    metadata: {
      apiName: "pathways",
      displayName: "pathways",
      pluralDisplayName: "pathways",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pathwayId",
});

export const actionRegisterRegulatoryAnchor = defineCreateObjectAction({
  objectType: objRegulatoryAnchor,
  apiName: "register-regulatory-anchor",
  displayName: "Register Regulatory Anchor",
  description: "Register a new verified regulatory anchor from the eCFR versioner API with byte-exact quoted spans.",
  status: "active",
  parameterConfiguration: {
    anchorId: reqStr(),
    cfrTitle: reqInt(),
    sectionLabel: reqStr(),
    quotedSpan: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateVerificationRun = defineCreateObjectAction({
  objectType: objVerificationRun,
  apiName: "initiate-verification-run",
  displayName: "Initiate Verification Run",
  description: "Trigger a citation verification run that re-fetches all anchors and checks for drift.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    status: reqStr(),
    anchorsChecked: reqInt(),
    driftCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComposeCompliancePathway = defineCreateObjectAction({
  objectType: objCompliancePathway,
  apiName: "compose-compliance-pathway",
  displayName: "Compose Compliance Pathway",
  description: "Create a new compliance pathway by linking regulatory anchors into a navigable sequence.",
  status: "active",
  parameterConfiguration: {
    pathwayId: reqStr(),
    pathwayName: reqStr(),
    objectiveDescription: reqStr(),
    isPubliclyAvailable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "enroll-operator-profile",
  displayName: "Enroll Operator Profile",
  description: "Register an independent operator for compliance navigation within the SEC jurisdiction scope.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    operatorName: reqStr(),
    jurisdictionScope: reqStr(),
    isLicensedProfessional: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCitationDrift = defineCreateObjectAction({
  objectType: objCitationCatalogEntry,
  apiName: "flag-citation-drift",
  displayName: "Flag Citation Drift",
  description: "Mark a catalog entry as drifted when verification detects a mismatch against live source text.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    findingType: reqStr(),
    sourceUrl: reqStr(),
    byteExactMatch: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
