import * as React from 'react';
import type {
  RenderNodeFn,
  RenderMarkFn,
  RenderEditorFn,
  RenderTextFn,
  Plugin,
  RenderEditorProps,
} from './plugin';
import type {Value} from './types';
import defaultPlugin from './default-plugin';
import Editor from './editor';

export {default as Value} from './value';
export * as RenderUtils from './utils';
export * from './types';

interface Props {
  value: Value;
  renderNode?: RenderNodeFn;
  renderMark?: RenderMarkFn;
  renderEditor?: RenderEditorFn;
  renderText?: RenderTextFn;
  plugins?: Array<Plugin>;
}

const SlateRenderer = React.memo<Props>(
  ({
    value,
    renderEditor,
    renderMark,
    renderNode,
    renderText,
    plugins: propsPlugins,
  }) => {
    const editor = React.useRef(new Editor(value)).current;
    const plugins = React.useMemo<Array<Plugin>>(() => {
      return [
        {
          renderNode,
          renderMark,
          renderEditor,
          renderText,
        },
        ...propsPlugins,
        defaultPlugin,
      ];
    }, [renderNode, renderMark, renderEditor, renderText, propsPlugins]);

    return editor.run(plugins, 'renderEditor', {
      autoCorrect: false,
      autoFocus: false,
      className: '',
      editor,
      id: '',
      onChange: () => {},
      options: {},
      plugins,
      readOnly: true,
      role: '',
      schema: {},
      spellCheck: false,
      style: {},
      tabIndex: 0,
      value,
    } satisfies RenderEditorProps);
  }
);

SlateRenderer.displayName = 'SlateRenderer';

export default SlateRenderer;
