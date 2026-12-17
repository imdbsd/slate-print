import * as React from 'react';
import type { RenderNodeProps } from '../plugin';

const renderNode = (props: RenderNodeProps): React.ReactNode => props.children as any;

export default renderNode;
