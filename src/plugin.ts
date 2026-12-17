import * as React from 'react';
import type { Value, Node, Document, Mark } from './types';
import type Editor from './editor';

export type RenderEditorProps = {
  autoCorrect: boolean;
  autoFocus: boolean;
  className: string;
  editor: Editor;
  id: string;
  onChange: (...args: any[]) => any;
  options: Record<string, unknown>;
  plugins: Array<Plugin>;
  readOnly: boolean;
  role: string;
  schema: Record<string, unknown>;
  spellCheck: boolean;
  style: Record<string, unknown>;
  tabIndex: number;
  value: Value;
};
export type RenderNodeProps = {
  attributes: Record<string, any>;
  children: React.ReactNode;
  node: Node;
  parent: Document | Node;
  editor: Editor;
  readOnly: boolean;
  isFocused: boolean;
  isSelected: boolean;
  decorations: Array<any>;
  block: Node;
};
export type RenderMarkProps = {
  mark: Mark;
  attributes: Record<string, any>;
  children: React.ReactNode;
  editor: Editor;
  marks: Array<Mark>;
  node?: Node | null;
  offset: number;
  text: string;
};
export type RenderTextProps = {
  text: string;
  attributes: Record<string, any>;
};
export type RenderToArrayProps = {
  plugins: Array<Plugin>;
  value: Value;
};

export type NextFn = () => React.ReactNode | null | undefined;

export type RenderEditorFn = (
  props: RenderEditorProps,
  editor: Editor,
  next: NextFn
) => React.ReactNode | null | undefined;
export type RenderNodeFn = (
  props: RenderNodeProps,
  editor: Editor,
  next: NextFn
) => React.ReactNode | null | undefined;
export type RenderMarkFn = (
  props: RenderMarkProps,
  editor: Editor,
  next: NextFn
) => React.ReactNode | null | undefined;
export type RenderTextFn = (
  props: RenderTextProps,
  editor: Editor,
  next: NextFn
) => React.ReactNode | null | undefined;
export type RenderToArrayFn = (
  props: RenderToArrayProps,
  editor: any,
  next: NextFn
) => Array<React.ReactNode>;

export type Plugin = {
  renderEditor?: RenderEditorFn;
  renderNode?: RenderNodeFn;
  renderMark?: RenderMarkFn;
  renderText?: RenderTextFn;
  renderToArray?: RenderToArrayFn;
};
