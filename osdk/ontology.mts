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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5820 under ADR-2608130100 and ADR-0093.",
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

export const objSalesOpportunity = defineObject({
  apiName: "SalesOpportunity",
  displayName: "Sales Opportunity",
  pluralDisplayName: "Sales Opportunitys",
  description: "A governed deal record that moves through a pipeline and is transitioned or closed by reps whose discount authority and subscription entitlements are validated before commit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dealName: str(),
    pipelineStage: str(),
    dealValue: dbl(),
    discountPercent: dbl(),
    closedAt: ts(),
    isConvertible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccountRecord = defineObject({
  apiName: "AccountRecord",
  displayName: "Account Record",
  pluralDisplayName: "Account Records",
  description: "An organization or entity that holds subscription entitlements and is the target of sales opportunities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accountName: str(),
    industryCode: str(),
    annualRevenue: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubscriptionEntitlement = defineObject({
  apiName: "SubscriptionEntitlement",
  displayName: "Subscription Entitlement",
  pluralDisplayName: "Subscription Entitlements",
  description: "A scoped entitlement governing what a subscription plan grants to an account, including feature access, seat count, and renewal terms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTier: str(),
    seatCount: int(),
    renewalDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineStageTransition = defineObject({
  apiName: "PipelineStageTransition",
  displayName: "Pipeline Stage Transition",
  pluralDisplayName: "Pipeline Stage Transitions",
  description: "A record of a stage change within the governed pipeline, validated by the SubscriptionGovernor for sequence validity and double-close prevention.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fromStage: str(),
    toStage: str(),
    transitionedAt: ts(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevenueRecognitionEntry = defineObject({
  apiName: "RevenueRecognitionEntry",
  displayName: "Revenue Recognition Entry",
  pluralDisplayName: "Revenue Recognition Entrys",
  description: "An append-only ledger entry recording straight-line ASC 606 / IFRS 15 revenue recognition for a subscription period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recognizedAmount: dbl(),
    recognitionPeriodStart: ts(),
    recognitionPeriodEnd: ts(),
    isReversed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only audit record capturing governance decisions, gate evaluations, and state changes for compliance and traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    gateResult: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAccountHasOpportunity = defineLink({
  apiName: "accountHasOpportunity",
  one: {
    object: objAccountRecord,
    metadata: {
      apiName: "opportunities",
      displayName: "opportunities",
      pluralDisplayName: "opportunities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesOpportunity,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAccountHoldsEntitlement = defineLink({
  apiName: "accountHoldsEntitlement",
  one: {
    object: objAccountRecord,
    metadata: {
      apiName: "entitlements",
      displayName: "entitlements",
      pluralDisplayName: "entitlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubscriptionEntitlement,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOpportunityHasTransition = defineLink({
  apiName: "opportunityHasTransition",
  one: {
    object: objSalesOpportunity,
    metadata: {
      apiName: "transitions",
      displayName: "transitions",
      pluralDisplayName: "transitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineStageTransition,
    metadata: {
      apiName: "opportunity",
      displayName: "opportunity",
      pluralDisplayName: "opportunity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntitlementGeneratesRevenue = defineLink({
  apiName: "entitlementGeneratesRevenue",
  one: {
    object: objSubscriptionEntitlement,
    metadata: {
      apiName: "revenueEntries",
      displayName: "revenueEntries",
      pluralDisplayName: "revenueEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRevenueRecognitionEntry,
    metadata: {
      apiName: "entitlement",
      displayName: "entitlement",
      pluralDisplayName: "entitlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransitionLoggedInAudit = defineLink({
  apiName: "transitionLoggedInAudit",
  one: {
    object: objPipelineStageTransition,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "transition",
      displayName: "transition",
      pluralDisplayName: "transition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAdvancePipelineStage = defineCreateObjectAction({
  objectType: objSalesOpportunity,
  apiName: "advance-pipeline-stage",
  displayName: "Advance Pipeline Stage",
  description: "Transitions a deal to the next pipeline stage after validating stage-sequence validity and double-close prevention via the SubscriptionGovernor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dealName: reqStr(),
    pipelineStage: reqStr(),
    dealValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyDiscountAuthority = defineCreateObjectAction({
  objectType: objSalesOpportunity,
  apiName: "apply-discount-authority",
  displayName: "Apply Discount Authority",
  description: "Applies a discount to a deal after checking the rep's discount-authority limits against the requested discount percentage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dealName: reqStr(),
    pipelineStage: reqStr(),
    dealValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateEntitlementScope = defineCreateObjectAction({
  objectType: objSubscriptionEntitlement,
  apiName: "validate-entitlement-scope",
  displayName: "Validate Entitlement Scope",
  description: "Checks whether the requested subscription features or seat counts fall within the account's current entitlement scope before committing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTier: reqStr(),
    seatCount: reqInt(),
    renewalDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecognizeSubscriptionRevenue = defineCreateObjectAction({
  objectType: objRevenueRecognitionEntry,
  apiName: "recognize-subscription-revenue",
  displayName: "Recognize Subscription Revenue",
  description: "Creates a straight-line ASC 606 / IFRS 15 revenue recognition entry for the current subscription period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recognizedAmount: reqDbl(),
    recognitionPeriodStart: reqTs(),
    recognitionPeriodEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceAudit = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-governance-audit",
  displayName: "Record Governance Audit",
  description: "Appends an immutable audit entry capturing a governance gate evaluation result for compliance traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
