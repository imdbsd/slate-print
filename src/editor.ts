import type {Plugin, ValueType} from './types';

export type Command<
  K extends keyof Plugin<TScope>,
  TScope extends string = string,
> = NonNullable<Plugin<TScope>[K]>;

export class Editor<TScope extends string = string> {
  value: ValueType<TScope>;
  key: number = 0;
  generateId: typeof undefined | (() => string) = undefined;

  constructor(value: ValueType<TScope>, generateId?: () => string) {
    this.value = value;
    this.generateId = generateId;
  }

  generateKey = () => {
    const key = this.key++;
    return this.generateId ? `${this.generateId()}-${key}` : `${key}`;
  };

  run = <K extends keyof Plugin<TScope>>(
    plugins: Array<Plugin<TScope>>,
    command: K,
    props: any
  ) => {
    let i = 0;
    const next = () => {
      const plugin = plugins[i];
      i = i + 1;
      if (!plugin) {
        return null;
      }
      const pluginCommand = plugin[command];
      if (!pluginCommand) {
        return next();
      }
      return pluginCommand(props, this, next);
    };

    return next();
  };
}

export default Editor;
