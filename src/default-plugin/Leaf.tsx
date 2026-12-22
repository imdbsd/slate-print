import * as React from 'react';
import type {Text as TextType, Leaf as LeafType, Mark} from '../types';
import type {Plugin, RenderMarkProps, RenderTextProps} from '../types';
import Editor from '../editor';

interface Props<TScope extends string> {
  editor: Editor<TScope>;
  leaf: LeafType<TScope>;
  index: number;
  node: TextType<TScope>;
  offset: number;
  plugins: Array<Plugin<TScope>>;
}

const LeafInner = <TScope extends string>({
  editor,
  leaf,
  index,
  node,
  offset,
  plugins,
}: Props<TScope>) => {
  const {marks} = leaf as any;

  const textNode = React.useMemo(() => {
    return editor.run(plugins, 'renderText', {
      attributes: {'data-key': index, key: index},
      text: (leaf as any).text || '',
    } satisfies RenderTextProps);
  }, [editor, index, (leaf as any).text, plugins]);

  const renderMarks = React.useCallback(
    (children: React.ReactNode, mark: Mark<TScope>) => {
      const key = editor.generateKey();

      return (
        editor.run(plugins, 'renderMark', {
          mark,
          attributes: {'data-key': key, key},
          children,
          editor,
          marks,
          node: node as any,
          offset,
          text: (leaf as any).text || '',
        } satisfies RenderMarkProps<TScope>) || null
      );
    },
    [editor, (leaf as any).text, marks, node, offset, plugins]
  );

  return marks ? marks.reduce(renderMarks, textNode) : textNode;
};

export const Leaf = React.memo(LeafInner) as typeof LeafInner;

(Leaf as any).displayName = 'Leaf';

export default Leaf;
