import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateWalkthrough {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compliant: {
      displayName: 'Compliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floorArea: {
      displayName: 'FloorArea';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Dispatch the site-monitoring robot to perform a compliance walkthrough at the specified site.
   */
  export interface Params {
    readonly compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floorArea: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspection: ActionParam.PrimitiveType<'timestamp'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch the site-monitoring robot to perform a compliance walkthrough at the specified site.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateWalkthrough.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateWalkthrough.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch the site-monitoring robot to perform a compliance walkthrough at the specified site.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [compliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} floorArea
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastInspection
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateWalkthrough extends ActionDefinition<initiateWalkthrough.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateWalkthrough';
    description: 'Dispatch the site-monitoring robot to perform a compliance walkthrough at the specified site.';
    displayName: 'Initiate Walkthrough';
    modifiedEntities: {
      SiteRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateWalkthrough.ParamsDefinition;
    rid: 'ri.action.initiate-walkthrough';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-walkthrough';

    signatures: initiateWalkthrough.Signatures;
  };
  apiName: 'initiateWalkthrough';
  type: 'action';
  unsanitizedApiName: 'initiate-walkthrough';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateWalkthrough: initiateWalkthrough = {
  apiName: 'initiateWalkthrough',
  type: 'action',
  unsanitizedApiName: 'initiate-walkthrough',
  osdkMetadata: $osdkMetadata,
};
