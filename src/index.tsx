import * as React from 'react';
import type {
  RenderNodeFn,
  RenderMarkFn,
  RenderEditorFn,
  RenderTextFn,
  Plugin,
} from './plugin';
import type {Value} from './types';
import defaultPlugin from './default-plugin';
import Editor from './editor';

export {default as Value} from './value';
export * as RenderUtils from './utils';

type Props = {
  value: Value;
  renderNode?: RenderNodeFn;
  renderMark?: RenderMarkFn;
  renderEditor?: RenderEditorFn;
  renderText?: RenderTextFn;
  plugins?: Array<Plugin>;
};

export default class SlateRenderer extends React.PureComponent<Props> {
  plugins: Array<Plugin>;

  constructor(props: Props) {
    super(props);
    const {
      plugins = [],
      renderNode,
      renderMark,
      renderEditor,
      renderText,
    } = props;
    const propsPlugin: Plugin = {
      renderNode,
      renderMark,
      renderEditor,
      renderText,
    };
    this.plugins = [propsPlugin, ...plugins, defaultPlugin as any];
  }

  render() {
    const editor = new Editor(this.props.value);
    const props: any = {
      autoCorrect: false,
      autoFocus: false,
      className: '',
      editor,
      id: '',
      onChange: () => {},
      options: {},
      plugins: this.plugins,
      readOnly: true,
      role: '',
      schema: {},
      spellCheck: false,
      style: {},
      tabIndex: 0,
      value: this.props.value,
    };

    return (
      (editor.run(this.plugins as any, 'renderEditor' as any, props) as any) ||
      null
    );
  }
}
