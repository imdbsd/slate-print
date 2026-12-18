import * as React from 'react';
import type {Text as TextType, Leaf as LeafType, Mark} from '../types';
import type {Plugin, RenderMarkProps, RenderTextProps} from '../plugin';
import Editor from '../editor';

interface Props {
  editor: Editor;
  leaf: LeafType;
  index: number;
  node: TextType;
  offset: number;
  plugins: Array<Plugin>;
}

export const Leaf = React.memo<Props>(
  ({editor, leaf, index, node, offset, plugins}) => {
    const {marks} = leaf;

    const textNode = React.useMemo(() => {
      return editor.run(plugins, 'renderText', {
        attributes: {'data-key': index, key: index},
        text: leaf.text || '',
      } satisfies RenderTextProps);
    }, [editor, index, leaf.text, plugins]);

    const renderMarks = React.useCallback(
      (children: React.ReactNode, mark: Mark) => {
        const key = editor.generateKey();

        return (
          editor.run(plugins, 'renderMark', {
            mark,
            attributes: {'data-key': key, key},
            children,
            editor,
            marks,
            node,
            offset,
            text: leaf.text || '',
          } satisfies RenderMarkProps) || null
        );
      },
      [editor, leaf.text, marks, node, offset, plugins]
    );

    return marks ? marks.reduce(renderMarks, textNode) : textNode;
  }
);

Leaf.displayName = 'Leaf';

export default Leaf;
