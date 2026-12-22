import * as React from 'react';
import type {
  ValueType,
  RenderNodeFn,
  RenderMarkFn,
  RenderEditorFn,
  RenderTextFn,
  Plugin,
  RenderEditorProps,
} from './types';
import {getDefaultPlugin} from './default-plugin';
import Editor from './editor';

interface Props<TScope extends string> {
  value: ValueType<TScope>;
  renderNode?: RenderNodeFn<TScope>;
  renderMark?: RenderMarkFn<TScope>;
  renderEditor?: RenderEditorFn<TScope>;
  renderText?: RenderTextFn<TScope>;
  plugins?: Array<Plugin<TScope>>;
}

const RendererComponent = <TScope extends string>({
  value,
  renderEditor,
  renderMark,
  renderNode,
  renderText,
  plugins: propsPlugins,
}: Props<TScope>) => {
  const editor = React.useRef(new Editor<TScope>(value)).current;
  const plugins = React.useMemo<Array<Plugin<TScope>>>(() => {
    return [
      {
        renderNode,
        renderMark,
        renderEditor,
        renderText,
      },
      ...propsPlugins,
      getDefaultPlugin<TScope>(),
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
  } satisfies RenderEditorProps<TScope>);
};

type RendererComponentType = {
  <TScope extends string>(props: Props<TScope>): React.ReactElement | null;
  displayName?: string;
};

const Renderer = React.memo(RendererComponent) as RendererComponentType;

Renderer.displayName = 'SlateRenderer';

export default Renderer;
