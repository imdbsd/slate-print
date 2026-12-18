/**
 * Augment this module to customize node types globally or per scope:
 *
 * declare module '@imdbsd/slate-print' {
 *   export interface CustomTypes {
 *     Block: MyBlock;
 *   }
 *   export interface ScopeTypes {
 *     myScope: {
 *       Block: MyScopedBlock;
 *     };
 *   }
 * }
 */
declare module '@imdbsd/slate-print' {
  export interface CustomTypes {
    [key: string]: unknown;
  }

  export interface ScopeTypes {
    [key: string]: unknown;
  }
}
