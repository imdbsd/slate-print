import * as React from 'react';
import type {RenderEditorProps} from '../types';
import Node from './Node';
import Editor from '../editor';

const renderEditor = <TScope extends string = string>(
  props: RenderEditorProps<TScope>,
  editor: Editor<TScope>
): React.ReactNode => {
  const {value, plugins} = props;
  const {document} = value as any;

  if (document && (document as any).nodes) {
    return React.createElement(
      React.Fragment,
      null,
      (document as any).nodes.map((node: any, i: number) =>
        React.createElement(Node as any, {
          key: i.toString(),
          editor,
          node,
          parent: document,
          block: node,
          plugins,
        })
      )
    );
  }
  return null;
};

export default renderEditor;
