import * as React from 'react';
import type Editor from './editor';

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

export type BaseInline<TScope extends string = string> = {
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

export type BaseBlockJSON<TScope extends string = string> = {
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

export type ValueType<TScope extends string = string> = {
  key: string;
  object?: 'value';
  document?: Document<TScope>;
  data?: Data;
};

export type NextFn = () => React.ReactNode | null | undefined;

export type RenderEditorProps<TScope extends string = string> = {
  autoCorrect: boolean;
  autoFocus: boolean;
  className: string;
  editor: Editor<TScope>;
  id: string;
  onChange: (...args: any[]) => any;
  options: Record<string, unknown>;
  plugins: Array<Plugin<TScope>>;
  readOnly: boolean;
  role: string;
  schema: Record<string, unknown>;
  spellCheck: boolean;
  style: Record<string, unknown>;
  tabIndex: number;
  value: ValueType<TScope>;
};
export type RenderNodeProps<TScope extends string = string> = {
  attributes: Record<string, any>;
  children: React.ReactNode;
  node: Node<TScope>;
  parent: Document<TScope> | Node<TScope>;
  editor: Editor<TScope>;
  readOnly: boolean;
  isFocused: boolean;
  isSelected: boolean;
  decorations: Array<any>;
  block: Node<TScope>;
};
export type RenderMarkProps<TScope extends string = string> = {
  mark: Mark<TScope>;
  attributes: Record<string, any>;
  children: React.ReactNode;
  editor: Editor<TScope>;
  marks: Array<Mark<TScope>>;
  node?: Node<TScope> | null;
  offset: number;
  text: string;
};
export type RenderTextProps = {
  text: string;
  attributes: Record<string, any>;
};
export type RenderToArrayPluginProps<TScope extends string = string> = {
  plugins: Array<Plugin<TScope>>;
  value: ValueType<TScope>;
};

export type RenderToArrayProps<TScope extends string = string> = {
  value: ValueType<TScope>;
  generateId?: () => string;
  renderNode?: RenderNodeFn<TScope>;
  renderMark?: RenderMarkFn<TScope>;
  renderEditor?: RenderEditorFn<TScope>;
  plugins?: Array<Plugin<TScope>>;
};

export type RenderToArrayValue = Array<React.ReactNode>;

export type RenderEditorFn<TScope extends string = string> = (
  props: RenderEditorProps<TScope>,
  editor: Editor<TScope>,
  next: NextFn
) => React.ReactNode | null | undefined;
export type RenderNodeFn<TScope extends string = string> = (
  props: RenderNodeProps<TScope>,
  editor: Editor<TScope>,
  next: NextFn
) => React.ReactNode | null | undefined;
export type RenderMarkFn<TScope extends string = string> = (
  props: RenderMarkProps<TScope>,
  editor: Editor<TScope>,
  next: NextFn
) => React.ReactNode | null | undefined;
export type RenderTextFn<TScope extends string = string> = (
  props: RenderTextProps,
  editor: Editor<TScope>,
  next: NextFn
) => React.ReactNode | null | undefined;
export type RenderToArrayFn<TScope extends string = string> = (
  props: RenderToArrayPluginProps<TScope>,
  editor: Editor<TScope>,
  next: NextFn
) => RenderToArrayValue;

export type Plugin<TScope extends string = string> = {
  renderEditor?: RenderEditorFn<TScope>;
  renderNode?: RenderNodeFn<TScope>;
  renderMark?: RenderMarkFn<TScope>;
  renderText?: RenderTextFn<TScope>;
  renderToArray?: RenderToArrayFn<TScope>;
};
