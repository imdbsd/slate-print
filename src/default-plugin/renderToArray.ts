import * as React from 'react';
import type {RenderToArrayProps} from '../types';
import Node from './Node';
import Editor from '../editor';

const renderToArray = <TScope extends string = string>(
  props: RenderToArrayProps<TScope>,
  editor: Editor<TScope>
): Array<React.ReactNode> => {
  const {value, plugins} = props;
  const {document} = value as any;

  return document && (document as any).nodes
    ? (document as any).nodes.map((node: any, i: number) =>
        React.createElement(Node as any, {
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
