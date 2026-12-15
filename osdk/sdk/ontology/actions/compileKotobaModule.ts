import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileKotobaModule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleSizeBytes: {
      displayName: 'BundleSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    compileTarget: {
      displayName: 'CompileTarget';
      multiplicity: false;
      nullable: false;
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
    lastCompiledAt: {
      displayName: 'LastCompiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    moduleSourcePath: {
      displayName: 'ModuleSourcePath';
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
   * Triggers amu compile --target wasm32-browser for the specified kotoba source module.
   */
  export interface Params {
    readonly bundleSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly compileTarget: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCompiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly moduleSourcePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers amu compile --target wasm32-browser for the specified kotoba source module.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileKotobaModule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileKotobaModule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers amu compile --target wasm32-browser for the specified kotoba source module.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} bundleSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} compileTarget
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCompiledAt]
 * @param {ActionParam.PrimitiveType<"string">} moduleSourcePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileKotobaModule extends ActionDefinition<compileKotobaModule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileKotobaModule';
    description: 'Triggers amu compile --target wasm32-browser for the specified kotoba source module.';
    displayName: 'Compile Kotoba Module';
    modifiedEntities: {
      KotobaUiModule: {
        created: true;
        modified: false;
      };
    };
    parameters: compileKotobaModule.ParamsDefinition;
    rid: 'ri.action.compile-kotoba-module';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-kotoba-module';

    signatures: compileKotobaModule.Signatures;
  };
  apiName: 'compileKotobaModule';
  type: 'action';
  unsanitizedApiName: 'compile-kotoba-module';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileKotobaModule: compileKotobaModule = {
  apiName: 'compileKotobaModule',
  type: 'action',
  unsanitizedApiName: 'compile-kotoba-module',
  osdkMetadata: $osdkMetadata,
};
