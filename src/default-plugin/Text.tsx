import * as React from 'react';
import type {Document, Node, Text as TextType} from '../types';
import type {Plugin} from '../types';
import Leaf from './Leaf';
import Editor from '../editor';

interface Props<TScope extends string> {
  editor: Editor<TScope>;
  node: TextType<TScope>;
  parent: Document<TScope> | Node<TScope>;
  plugins: Array<Plugin<TScope>>;
}

const TextNodeInner = <TScope extends string>({
  editor,
  node,
  plugins,
}: Props<TScope>) => {
  let offset = 0;

  return (
    <>
      {(node as any).leaves.map((leaf: any, index: number) => {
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
};

const TextNode = React.memo(TextNodeInner) as typeof TextNodeInner;

(TextNode as any).displayName = 'TextNode';

export default TextNode;
