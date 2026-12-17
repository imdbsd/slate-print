import type { Plugin } from "./plugin";
import type { Value } from "./types";

export type Command<K extends keyof Plugin> = NonNullable<Plugin[K]>;

export default class Editor {
  value: Value;
  key: number = 0;
  generateId: typeof undefined | (() => string) = undefined;

  constructor(value: Value, generateId?: () => string) {
    this.value = value;
    this.generateId = generateId;
  }

  generateKey = () => {
    const key = this.key++;
    return this.generateId ? `${this.generateId()}-${key}` : key;
  };

  run = <K extends keyof Plugin>(
    plugins: Array<Plugin>,
    command: K,
    props: any,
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
