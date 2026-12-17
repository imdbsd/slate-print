import * as React from 'react';
import type {Text as TextType, Leaf as LeafType, Mark} from '../types';
import type {Plugin} from '../plugin';
import Editor from '../editor';

type Props = {
  editor: Editor;
  leaf: LeafType;
  index: number;
  node: TextType;
  offset: number;
  plugins: Array<Plugin>;
};

export default class Leaf extends React.PureComponent<Props> {
  render() {
    const {editor, leaf, index, node, offset, plugins} = this.props;
    const {marks} = leaf as any;

    const renderTextProps: any = {
      attributes: {'data-key': index, key: index},
      text: leaf.text || '',
    };
    const textNode =
      (editor.run(
        plugins as any,
        'renderText' as any,
        renderTextProps
      ) as any) || null;

    return marks
      ? marks.reduce(
          (children: React.ReactNode, mark: Mark): React.ReactNode => {
            const key = editor.generateKey();
            const renderLeafProps: any = {
              mark,
              attributes: {'data-key': key, key},
              children,
              editor,
              marks,
              node,
              offset,
              text: leaf.text || '',
            };

            return (
              (editor.run(
                plugins as any,
                'renderMark' as any,
                renderLeafProps
              ) as any) || null
            );
          },
          textNode
        )
      : textNode;
  }
}
