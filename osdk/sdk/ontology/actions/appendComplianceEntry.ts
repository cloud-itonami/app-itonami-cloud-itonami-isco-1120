import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendComplianceEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chainHash: {
      displayName: 'ChainHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryType: {
      displayName: 'EntryType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    immutable: {
      displayName: 'Immutable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ledgerTimestamp: {
      displayName: 'LedgerTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Append an immutable entry to the compliance audit ledger.
   */
  export interface Params {
    readonly chainHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly immutable: ActionParam.PrimitiveType<'boolean'>;

    readonly ledgerTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append an immutable entry to the compliance audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendComplianceEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendComplianceEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append an immutable entry to the compliance audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [chainHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} immutable
 * @param {ActionParam.PrimitiveType<"timestamp">} ledgerTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendComplianceEntry extends ActionDefinition<appendComplianceEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendComplianceEntry';
    description: 'Append an immutable entry to the compliance audit ledger.';
    displayName: 'Append Compliance Entry';
    modifiedEntities: {
      ComplianceLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: appendComplianceEntry.ParamsDefinition;
    rid: 'ri.action.append-compliance-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-compliance-entry';

    signatures: appendComplianceEntry.Signatures;
  };
  apiName: 'appendComplianceEntry';
  type: 'action';
  unsanitizedApiName: 'append-compliance-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendComplianceEntry: appendComplianceEntry = {
  apiName: 'appendComplianceEntry',
  type: 'action',
  unsanitizedApiName: 'append-compliance-entry',
  osdkMetadata: $osdkMetadata,
};
