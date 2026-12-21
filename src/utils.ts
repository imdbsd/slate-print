import * as React from 'react';
import type {
  RenderNodeFn,
  RenderMarkFn,
  RenderEditorFn,
  Plugin,
  RenderToArrayProps,
} from './types';
import type {
  Block,
  BlockJSON,
  Inline,
  InlineJSON,
  Node,
  NodeJSON,
  Text,
  TextJSON,
  Value,
} from './types';
import {getDefaultPlugin} from './default-plugin';
import Editor from './editor';

export {default as Value} from './value';

let n = 0;
export const generateKey = () => `${n++}`;

interface Props<TScope extends string> {
  value: Value<TScope>;
  generateId?: () => string;
  renderNode?: RenderNodeFn<TScope>;
  renderMark?: RenderMarkFn<TScope>;
  renderEditor?: RenderEditorFn<TScope>;
  plugins?: Array<Plugin<TScope>>;
}

export const renderToArray = <TScope extends string>(props: Props<TScope>) => {
  const {renderNode, renderMark, renderEditor} = props;
  const propsPlugin: Plugin<TScope> = {
    renderNode,
    renderMark,
    renderEditor,
  };
  const plugins: Array<Plugin<TScope>> = [
    propsPlugin,
    ...(props.plugins || []),
    getDefaultPlugin<TScope>(),
  ];
  const editor = new Editor<TScope>(props.value, props.generateId);

  return (
    (editor.run(plugins, 'renderToArray', {
      plugins,
      value: props.value,
    } satisfies RenderToArrayProps<TScope>) as Array<React.ReactNode>) || []
  );
};

export const isBlock = (node: any): node is Block =>
  typeof node === 'object' && node.object === 'block';
export const isInline = (node: any): node is Inline =>
  typeof node === 'object' && node.object === 'inline';
export const isText = (node: any): node is Text =>
  typeof node === 'object' && node.object === 'text';

export const isBlockType = <T extends Block = Block>(
  node: any,
  type: Block['type']
): node is T => isBlock(node) && node.type === type;

export const isBlockJSONType = <T extends BlockJSON = BlockJSON>(
  node: any,
  type: BlockJSON['type']
): node is T => isBlock(node) && node.type === type;

export const isInlineType = <T extends Inline = Inline>(
  node: any,
  type: Inline['type']
): node is T => isInline(node) && node.type === type;

export const isInlineJSONType = <T extends InlineJSON = InlineJSON>(
  node: any,
  type: InlineJSON['type']
): node is T => isInline(node) && node.type === type;

export const isTextType = <T extends Text = Text>(
  node: any,
  type?: string
): node is T => {
  if (isText(node)) {
    if (typeof type === 'string' && 'type' in node) {
      return node.type === type;
    }
    return true;
  }
  return false;
};
export const isTextJSONType = <T extends TextJSON = TextJSON>(
  node: any,
  type?: string
): node is T => {
  if (isText(node)) {
    if (typeof type === 'string' && 'type' in node) {
      return node.type === type;
    }
    return true;
  }
  return false;
};

export const isNodeType = <T extends Node>(
  node: any,
  type: string
): node is T =>
  isBlockType(node, type) || isInlineType(node, type) || isTextType(node, type);

export const isNodeJSONType = <T extends NodeJSON = NodeJSON>(
  node: any,
  type: string
): node is T =>
  isBlockJSONType(node, type) ||
  isInlineJSONType(node, type) ||
  isTextJSONType(node, type);

export const getData = (node: Node, field: string) => {
  if (isBlock(node) || isInline(node)) {
    return node.data.get(field);
  }
};
