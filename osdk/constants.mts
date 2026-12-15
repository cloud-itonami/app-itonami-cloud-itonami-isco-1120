export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1120" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-112-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco1120executivepractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1120" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-08 1120 Executive Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent small-business executive (ISCO-08 1120) whose site-monitoring robot performs walkthrough and compliance capture under an Executive Governor that gates actions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-1120-executive-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExecutivePractice": "entityId",
  "SiteRecord": "entityId",
  "WalkthroughEvidence": "entityId",
  "GovernorDecision": "entityId",
  "ProposedAction": "entityId",
  "ComplianceLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-walkthrough": {
    "objectType": "SiteRecord",
    "primaryKey": "entityId"
  },
  "propose-governed-action": {
    "objectType": "ProposedAction",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-compliance-entry": {
    "objectType": "ComplianceLedger",
    "primaryKey": "entityId"
  },
  "verify-walkthrough-evidence": {
    "objectType": "WalkthroughEvidence",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
