import * as React from 'react';
import type {RenderNodeProps} from '../types';

const renderNode = <TScope extends string>(
  props: RenderNodeProps<TScope>
): React.ReactNode => props.children as any;

export default renderNode;
