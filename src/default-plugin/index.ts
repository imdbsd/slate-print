import type {Plugin} from '../types';
import renderEditor from './renderEditor';
import renderNode from './renderNode';
import renderText from './renderText';
import renderToArray from './renderToArray';

export const getDefaultPlugin = <
  TScope extends string = string,
>(): Plugin<TScope> => ({
  renderEditor,
  renderNode,
  renderText,
  renderToArray,
});

export default getDefaultPlugin;
