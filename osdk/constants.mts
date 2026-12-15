export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5820" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-582-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.governedcrmsubscriptionpipeline" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5820" as const;
export const ONTOLOGY_DISPLAY_NAME = "Governed CRM & Subscription-Commerce Pipeline" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.4 5820 software-publishing CRM/subscription-commerce SaaS platform with governed deal pipeline, discount-authority gates, entitlement scope checks, and ASC 606 revenue recognitio" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/governed-crm-subscription-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SalesOpportunity": "entityId",
  "AccountRecord": "entityId",
  "SubscriptionEntitlement": "entityId",
  "PipelineStageTransition": "entityId",
  "RevenueRecognitionEntry": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "advance-pipeline-stage": {
    "objectType": "SalesOpportunity",
    "primaryKey": "entityId"
  },
  "apply-discount-authority": {
    "objectType": "SalesOpportunity",
    "primaryKey": "entityId"
  },
  "validate-entitlement-scope": {
    "objectType": "SubscriptionEntitlement",
    "primaryKey": "entityId"
  },
  "recognize-subscription-revenue": {
    "objectType": "RevenueRecognitionEntry",
    "primaryKey": "entityId"
  },
  "record-governance-audit": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
