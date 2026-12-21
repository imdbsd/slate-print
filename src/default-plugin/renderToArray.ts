import * as React from 'react';
import type {RenderToArrayPluginProps, RenderToArrayValue} from '../types';
import Node from './Node';
import Editor from '../editor';

const renderToArray = <TScope extends string = string>(
  props: RenderToArrayPluginProps<TScope>,
  editor: Editor<TScope>
): RenderToArrayValue => {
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
