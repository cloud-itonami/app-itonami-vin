import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace forwardToolCall {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isForwarded: {
      displayName: 'IsForwarded';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    toolName: {
      displayName: 'ToolName';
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
   * Forwards a rewrapped MCP tools/call payload to the designated MCP router.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isForwarded: ActionParam.PrimitiveType<'boolean'>;

    readonly payloadSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly toolName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Forwards a rewrapped MCP tools/call payload to the designated MCP router.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: forwardToolCall.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<forwardToolCall.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Forwards a rewrapped MCP tools/call payload to the designated MCP router.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isForwarded
 * @param {ActionParam.PrimitiveType<"integer">} payloadSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} toolName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface forwardToolCall extends ActionDefinition<forwardToolCall.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'forwardToolCall';
    description: 'Forwards a rewrapped MCP tools/call payload to the designated MCP router.';
    displayName: 'Forward Tool Call';
    modifiedEntities: {
      McpToolCall: {
        created: true;
        modified: false;
      };
    };
    parameters: forwardToolCall.ParamsDefinition;
    rid: 'ri.action.forward-tool-call';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'forward-tool-call';

    signatures: forwardToolCall.Signatures;
  };
  apiName: 'forwardToolCall';
  type: 'action';
  unsanitizedApiName: 'forward-tool-call';
  osdkMetadata: typeof $osdkMetadata;
}

export const forwardToolCall: forwardToolCall = {
  apiName: 'forwardToolCall',
  type: 'action',
  unsanitizedApiName: 'forward-tool-call',
  osdkMetadata: $osdkMetadata,
};
