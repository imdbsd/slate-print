import * as React from 'react';
import type {RenderToArrayProps} from '../plugin';
import Node from './Node';
import Editor from '../editor';

const renderToArray = (
  props: RenderToArrayProps,
  editor: Editor
): Array<React.ReactNode> => {
  const {value, plugins} = props;
  const {document} = value as any;

  return document && (document as any).nodes
    ? (document as any).nodes.map((node: any, i: number) =>
        React.createElement(Node, {
          key: i.toString(),
          editor,
          node,
          parent: document,
          block: node,
          plugins,
        })
      )
    : [];
};

export default renderToArray;
