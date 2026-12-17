import * as React from 'react';
import type { RenderTextProps } from '../plugin';

const renderText = (props: RenderTextProps): React.ReactNode => (
  React.createElement(React.Fragment, { key: props.attributes.key }, props.text)
);

export default renderText;
