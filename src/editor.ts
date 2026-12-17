import type { Plugin } from './plugin';
import type { Value } from './types';

export type Command<K extends keyof Plugin> = NonNullable<Plugin[K]>;

export default class Editor {
  value: Value;

  constructor(value: Value) {
    this.value = value;
  }

  run = <K extends keyof Plugin>(
    plugins: Array<Plugin>,
    command: K,
    props: any
  ): any => {
    let i = 0;
    const next = (): any => {
      const plugin = plugins[i];
      i = i + 1;
      if (!plugin) {
        return null;
      }
      const pluginCommand = (plugin as any)[command];
      if (!pluginCommand) {
        return next();
      }
      return pluginCommand(props, this, next);
    };

    return next();
  };
}
