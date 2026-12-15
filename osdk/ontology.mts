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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1120 under ADR-2608130100 and ADR-0093.",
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

export const objExecutivePractice = defineObject({
  apiName: "ExecutivePractice",
  displayName: "Executive Practice",
  pluralDisplayName: "Executive Practices",
  description: "The independent small-business enterprise led by the managing director / CEO, representing the ISCO-08 1120 occupation scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    businessName: str(),
    foundedDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteRecord = defineObject({
  apiName: "SiteRecord",
  displayName: "Site Record",
  pluralDisplayName: "Site Records",
  description: "A physical business site owned or operated by the executive practice, subject to robot walkthrough inspection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    floorArea: dbl(),
    lastInspection: ts(),
    compliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWalkthroughEvidence = defineObject({
  apiName: "WalkthroughEvidence",
  displayName: "Walkthrough Evidence",
  pluralDisplayName: "Walkthrough Evidences",
  description: "Compliance evidence captured by the site-monitoring robot during a walkthrough inspection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    captureTimestamp: ts(),
    evidenceType: str(),
    confidenceScore: dbl(),
    verified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the Executive Governor when gating proposed actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTimestamp: ts(),
    decisionLevel: str(),
    approved: bool(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProposedAction = defineObject({
  apiName: "ProposedAction",
  displayName: "Proposed Action",
  pluralDisplayName: "Proposed Actions",
  description: "An action proposed by the actor (robot or operator) that requires governor gating before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    proposedTimestamp: ts(),
    riskLevel: str(),
    executed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceLedger = defineObject({
  apiName: "ComplianceLedger",
  displayName: "Compliance Ledger",
  pluralDisplayName: "Compliance Ledgers",
  description: "An immutable audit ledger recording compliance events and decisions for the executive practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerTimestamp: ts(),
    entryType: str(),
    immutable: bool(),
    chainHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPracticeOperatesSite = defineLink({
  apiName: "practiceOperatesSite",
  one: {
    object: objExecutivePractice,
    metadata: {
      apiName: "operatedSites",
      displayName: "operatedSites",
      pluralDisplayName: "operatedSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSiteRecord,
    metadata: {
      apiName: "parentPractice",
      displayName: "parentPractice",
      pluralDisplayName: "parentPractice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteHasWalkthrough = defineLink({
  apiName: "siteHasWalkthrough",
  one: {
    object: objSiteRecord,
    metadata: {
      apiName: "walkthroughRecords",
      displayName: "walkthroughRecords",
      pluralDisplayName: "walkthroughRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalkthroughEvidence,
    metadata: {
      apiName: "parentSite",
      displayName: "parentSite",
      pluralDisplayName: "parentSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActionRequiresGovernor = defineLink({
  apiName: "actionRequiresGovernor",
  one: {
    object: objProposedAction,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "parentAction",
      displayName: "parentAction",
      pluralDisplayName: "parentAction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionLoggedInLedger = defineLink({
  apiName: "decisionLoggedInLedger",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceLedger,
    metadata: {
      apiName: "parentDecision",
      displayName: "parentDecision",
      pluralDisplayName: "parentDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWalkthroughTriggersAction = defineLink({
  apiName: "walkthroughTriggersAction",
  one: {
    object: objWalkthroughEvidence,
    metadata: {
      apiName: "triggeredActions",
      displayName: "triggeredActions",
      pluralDisplayName: "triggeredActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProposedAction,
    metadata: {
      apiName: "parentEvidence",
      displayName: "parentEvidence",
      pluralDisplayName: "parentEvidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateWalkthrough = defineCreateObjectAction({
  objectType: objSiteRecord,
  apiName: "initiate-walkthrough",
  displayName: "Initiate Walkthrough",
  description: "Dispatch the site-monitoring robot to perform a compliance walkthrough at the specified site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    floorArea: reqDbl(),
    lastInspection: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeGovernedAction = defineCreateObjectAction({
  objectType: objProposedAction,
  apiName: "propose-governed-action",
  displayName: "Propose Governed Action",
  description: "Submit a proposed action for Executive Governor review and gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    proposedTimestamp: reqTs(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Record the Executive Governor's approval or rejection of a proposed action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionTimestamp: reqTs(),
    decisionLevel: reqStr(),
    approved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendComplianceEntry = defineCreateObjectAction({
  objectType: objComplianceLedger,
  apiName: "append-compliance-entry",
  displayName: "Append Compliance Entry",
  description: "Append an immutable entry to the compliance audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerTimestamp: reqTs(),
    entryType: reqStr(),
    immutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyWalkthroughEvidence = defineCreateObjectAction({
  objectType: objWalkthroughEvidence,
  apiName: "verify-walkthrough-evidence",
  displayName: "Verify Walkthrough Evidence",
  description: "Mark captured walkthrough evidence as independently verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    captureTimestamp: reqTs(),
    evidenceType: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
