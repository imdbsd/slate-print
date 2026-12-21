import * as React from 'react';
import type {Plugin, RenderNodeProps} from '../types';
import type {Node as NodeType, Document} from '../types';
import Text from './Text';
import Editor from '../editor';

interface Props<TScope extends string> {
  editor: Editor<TScope>;
  node: NodeType<TScope>;
  parent: Document<TScope> | NodeType<TScope>;
  block: NodeType<TScope>;
  plugins: Array<Plugin<TScope>>;
}

const NodeInner = <TScope extends string>({
  editor,
  node,
  parent,
  block,
  plugins,
}: Props<TScope>) => {
  const nodeAny = node as any;

  const renderChildren = React.useCallback(
    (childNode: NodeType<TScope>, i: number) => {
      const childBlock =
        (childNode as any).object === 'block' ? childNode : block;
      return (
        <Node
          key={i.toString()}
          editor={editor}
          node={childNode}
          parent={node}
          block={childBlock}
          plugins={plugins}
        />
      );
    },
    [block, editor, node, plugins]
  );

  if (nodeAny.object === 'text') {
    return (
      <Text<TScope>
        editor={editor}
        node={node as any}
        plugins={plugins}
        parent={parent}
      />
    );
  }

  const key = editor.generateKey();
  return (
    editor.run(plugins, 'renderNode', {
      node,
      attributes: {'data-key': key, key},
      children: nodeAny.nodes?.map(renderChildren) || <></>,
      block,
      parent,
      editor,
      readOnly: true,
      isFocused: false,
      isSelected: false,
      decorations: [],
    } satisfies RenderNodeProps<TScope>) || null
  );
};

const Node = React.memo(NodeInner) as typeof NodeInner;

(Node as any).displayName = 'Node';

export default Node;
