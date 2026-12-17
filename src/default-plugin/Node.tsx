import * as React from 'react';
import type {Plugin, RenderNodeProps} from '../plugin';
import type {Node as NodeType, Document} from '../types';
import Text from './Text';
import Editor from '../editor';

interface Props {
  editor: Editor;
  node: NodeType;
  parent: Document | NodeType;
  block: NodeType;
  plugins: Array<Plugin>;
}

const Node = React.memo<Props>(({editor, node, parent, block, plugins}) => {
  const renderChildren = React.useCallback(
    (childNode: NodeType, i: number) => {
      const childBlock = childNode.object === 'block' ? childNode : block;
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

  if (node.object === 'text') {
    return (
      <Text editor={editor} node={node} plugins={plugins} parent={parent} />
    );
  }

  const key = editor.generateKey();
  return (
    editor.run(plugins, 'renderNode', {
      node,
      attributes: {'data-key': key, key},
      children: node.nodes?.map(renderChildren) || <></>,
      block,
      parent,
      editor,
      readOnly: true,
      isFocused: false,
      isSelected: false,
      decorations: [],
    } satisfies RenderNodeProps) || null
  );
});

Node.displayName = 'Node';

export default Node;
