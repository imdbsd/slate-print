import * as React from 'react';
import type {Plugin} from '../plugin';
import type {Node as NodeType, Document} from '../types';
import Text from './Text';
import Editor from '../editor';

type Props = {
  editor: Editor;
  node: NodeType;
  parent: Document | NodeType;
  block: NodeType;
  plugins: Array<Plugin>;
};

export default class Node extends React.PureComponent<Props> {
  render() {
    const {editor, node, parent, block, plugins} = this.props;

    if ((node as any).object === 'text') {
      return (
        <Text
          editor={editor}
          node={node as any}
          plugins={plugins}
          parent={parent as any}
        />
      );
    }

    const childrenNodes =
      (node as any).nodes &&
      (node as any).nodes.map((childNode: any, i: number) => {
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
      });
    const children = <React.Fragment>{childrenNodes}</React.Fragment>;

    const key = editor.generateKey();
    const renderNodeProps: any = {
      node,
      attributes: {'data-key': key, key},
      children,
      block,
      parent,
      editor,
      readOnly: true,
      isFocused: false,
      isSelected: false,
      decorations: [],
    };

    return (
      (editor.run(
        plugins as any,
        'renderNode' as any,
        renderNodeProps
      ) as any) || null
    );
  }
}
