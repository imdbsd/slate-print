import * as React from 'react';
import type { Text as TextType } from '../types';
import type { Plugin } from '../plugin';
import Leaf from './Leaf';
import Editor from '../editor';

type Props = {
  editor: Editor;
  node: TextType;
  parent: any;
  plugins: Array<Plugin>;
};

export default class TextNode extends React.PureComponent<Props> {
  render() {
    const { editor, node, plugins } = this.props;
    let offset = 0;
    return (
      <React.Fragment>
        {node.leaves.map((leaf: any, index: number): React.ReactNode => {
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
      </React.Fragment>
    );
  }
}
