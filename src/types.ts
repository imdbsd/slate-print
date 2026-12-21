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
export interface CustomTypes {
  [key: string]: unknown;
}

export interface ScopeTypes {
  [key: string]: unknown;
}

/**
 * Customizing type
 */
type ExtendableTypes =
  | 'Node'
  | 'NodeJSON'
  | 'Block'
  | 'BlockJSON'
  | 'Inline'
  | 'InlineJSON'
  | 'Text'
  | 'TextJSON'
  | 'Mark'
  | 'MarkJSON'
  | 'Leaf'
  | 'LeafJSON';

type ScopedCustomType<
  TScope extends string,
  K extends ExtendableTypes,
> = TScope extends keyof ScopeTypes
  ? K extends keyof ScopeTypes[TScope]
    ? ScopeTypes[TScope][K]
    : unknown
  : unknown;

export type ExtendedEditorCustomType<TScope extends string> =
  unknown extends ScopeTypes[TScope] ? CustomTypes : ScopeTypes[TScope];

export type ExtendedType<
  TScope extends string,
  K extends ExtendableTypes,
  TBase,
> =
  unknown extends ScopedCustomType<TScope, K>
    ? unknown extends CustomTypes[K]
      ? TBase
      : CustomTypes[K]
    : ScopedCustomType<TScope, K>;

// types.js
export type Data = Map<string, unknown>;
export type DataJSON = Record<string, unknown>;

export type BaseMarkJSON = {type: string; data?: DataJSON};
export type MarkJSON<TScope extends string = string> = ExtendedType<
  TScope,
  'MarkJSON',
  BaseMarkJSON
>;

export type BaseMark = {
  key: string;
  type: string;
  data: Data;
};

export type Mark<TScope extends string = string> = ExtendedType<
  TScope,
  'Mark',
  BaseMark
>;

export type BaseLeafJSON<TScope extends string = string> = {
  marks?: Array<MarkJSON<TScope>>;
  text?: string;
};

export type LeafJSON<TScope extends string = string> = ExtendedType<
  TScope,
  'LeafJSON',
  BaseLeafJSON<TScope>
>;

export type BaseLeaf<TScope extends string = string> = {
  key: string;
  marks?: Array<Mark<TScope>>;
  text?: string;
};
export type Leaf<TScope extends string = string> = ExtendedType<
  TScope,
  'Leaf',
  BaseLeaf<TScope>
>;

export type BaseInlineJSON<TScope extends string = string> = {
  type: string;
  nodes?: Array<NodeJSON<TScope>>;
  data?: DataJSON;
  object: 'inline';
};

export type InlineJSON<TScope extends string = string> = ExtendedType<
  TScope,
  'InlineJSON',
  BaseInlineJSON<TScope>
>;

type BaseInline<TScope extends string = string> = {
  key: string;
  text: string;
  type: string;
  nodes?: Array<Node<TScope>>;
  data?: Data;
  object: 'inline';
};
export type Inline<TScope extends string = string> = ExtendedType<
  TScope,
  'Inline',
  BaseInline<TScope>
>;

type BaseBlockJSON<TScope extends string = string> = {
  type: string;
  nodes?: Array<NodeJSON<TScope>>;
  data?: DataJSON;
  object: 'block';
};
export type BlockJSON<TScope extends string = string> = ExtendedType<
  TScope,
  'BlockJSON',
  BaseBlockJSON<TScope>
>;

export type BaseBlock<TScope extends string = string> = {
  key: string;
  text: string;
  type: string;
  nodes?: Array<Node<TScope>>;
  data?: Data;
  object: 'block';
};
export type Block<TScope extends string = string> = ExtendedType<
  TScope,
  'Block',
  BaseBlock<TScope>
>;

type BaseTextJSON<TScope extends string = string> = {
  leaves: Array<LeafJSON<TScope>>;
  object: 'text';
};
export type TextJSON<TScope extends string = string> = ExtendedType<
  TScope,
  'TextJSON',
  BaseTextJSON<TScope>
>;

type BaseText<TScope extends string = string> = {
  key: string;
  text: string;
  leaves: Array<Leaf<TScope>>;
  marks: Array<Mark<TScope>>;
  object: 'text';
};
export type Text<TScope extends string = string> = ExtendedType<
  TScope,
  'Text',
  BaseText<TScope>
>;

type BaseNodeJSON<TScope extends string = string> =
  BlockJSON<TScope> | InlineJSON<TScope> | TextJSON<TScope>;
export type NodeJSON<TScope extends string = string> = ExtendedType<
  TScope,
  'NodeJSON',
  BaseNodeJSON<TScope>
>;

type BaseNode<TScope extends string = string> =
  Block<TScope> | Inline<TScope> | Text<TScope>;

export type Node<TScope extends string = string> = ExtendedType<
  TScope,
  'Node',
  BaseNode<TScope>
>;

export type DocumentJSON<TScope extends string = string> = {
  nodes?: Array<BlockJSON<TScope>>;
  data?: DataJSON;
  object?: 'document';
};

export type Document<TScope extends string = string> = {
  key: string;
  nodes?: Array<Block<TScope>>;
  data?: Data;
  object?: 'document';
};

export type ValueJSON<TScope extends string = string> = {
  object?: 'value';
  document?: DocumentJSON<TScope>;
  data?: Record<string, unknown>;
};

export type Value<TScope extends string = string> = {
  key: string;
  object?: 'value';
  document?: Document<TScope>;
  data?: Data;
};
