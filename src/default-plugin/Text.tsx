import * as React from 'react';
import type {Document, Node, Text as TextType} from '../types';
import type {Plugin} from '../plugin';
import Leaf from './Leaf';
import Editor from '../editor';

interface Props {
  editor: Editor;
  node: TextType;
  parent: Document | Node;
  plugins: Array<Plugin>;
}

const TextNode = React.memo<Props>(({editor, node, plugins}) => {
  let offset = 0;

  return (
    <>
      {node.leaves.map((leaf, index) => {
        offset += (leaf.text || '').length;
        return (
          <Leaf
            key={index.toString()}
            editor={editor}
            leaf={leaf}
            index={index}
            node={node}
            offset={offset}
            plugins={plugins}
          />
        );
      })}
    </>
  );
});

TextNode.displayName = 'TextNode';

export default TextNode;
