# @imdbsd/slate-print

A fork of [`slate-fast-renderer`](https://github.com/arrizalamin/slate-fast-renderer) — a small, fast renderer for read-only [Slate.js](https://www.slatejs.org/) documents.

This fork patches dependencies to the latest React / React DOM, adds full TypeScript support, and implements module type augmentation so consumers can customize node types globally or per scope.

## Install

```bash
pnpm add @imdbsd/slate-print react react-dom
```

## Usage

### Render a Slate value

```tsx
import * as React from 'react';
import SlateRenderer, {Value} from '@imdbsd/slate-print';

const value = Value.fromJSON({
  document: {
    nodes: [
      {
        object: 'block',
        type: 'paragraph',
        nodes: [
          {
            object: 'text',
            leaves: [{text: 'Hello World'}],
          },
        ],
      },
    ],
  },
});

export default function App() {
  return (
    <SlateRenderer
      value={value}
      renderNode={(props, editor, next) => {
        const {attributes, node, children} = props;
        if (node.object === 'text') return next();
        if (node.type === 'paragraph') {
          return <p {...attributes}>{children}</p>;
        }
        return next();
      }}
    />
  );
}
```

### Render to an array (non-React-renderer environments)

```ts
import {Value, RenderUtils} from '@imdbsd/slate-print';

const value = Value.fromJSON(valueJSON);
const nodes = RenderUtils.renderToArray({
  value,
  renderNode: (props, editor, next) => next(),
});
```

### Custom plugins

`SlateRenderer` accepts a `plugins` prop. Plugins are plain objects with optional handlers:

- `renderEditor(props, editor, next)`
- `renderNode(props, editor, next)`
- `renderMark(props, editor, next)`
- `renderText(props, editor, next)`
- `renderToArray(props, editor, next)`

The default plugin handles rendering blocks, text nodes, and leaves. Custom plugins run before the default plugin.

## TypeScript

Types are included and exported from the package root (and the `./types` subpath).

### Extending node types with module augmentation

By default, `Node`, `Block`, `Inline`, `Text`, `Mark`, `Leaf` and their `*JSON` counterparts use the built-in base shapes. You can replace them with your own types by augmenting the `@imdbsd/slate-print` module:

```ts
// slate-print.d.ts (or any ambient declaration file in your project)
import '@imdbsd/slate-print';

declare module '@imdbsd/slate-print' {
  export interface CustomTypes {
    Block: {
      object: 'block';
      key: string;
      text: string;
      type: 'paragraph' | 'heading';
      level?: number;
      nodes?: Array<Node>;
      data: Map<string, unknown>;
    };
    BlockJSON: {
      object: 'block';
      type: 'paragraph' | 'heading';
      level?: number;
      nodes?: Array<NodeJSON>;
      data?: Record<string, unknown>;
    };
  }
}
```

With this in place, `Block`, `Node`, `BlockJSON`, and `NodeJSON` (including inside `ValueType`, `RenderNodeProps`, and `RenderUtils` type guards) resolve to your redeclared types everywhere in your project.

### Scoped types

You can also define types for a specific scope, which take precedence over `CustomTypes`:

```ts
import '@imdbsd/slate-print';

declare module '@imdbsd/slate-print' {
  export interface ScopeTypes {
    article: {
      Block: {
        object: 'block';
        key: string;
        text: string;
        type: 'paragraph' | 'quote';
        nodes?: Array<Node<'article'>>;
        data: Map<string, unknown>;
      };
    };
  }
}
```

Then use the scope generic:

```ts
import type {Block, Node, ValueType} from '@imdbsd/slate-print';

type ArticleBlock = Block<'article'>;
type ArticleNode = Node<'article'>;
type ArticleValue = ValueType<'article'>;
```

If a scope does not define a given type, it falls back to `CustomTypes`, then to the base type.

### Extendable type keys

The following keys can be provided in `CustomTypes` or inside a `ScopeTypes` scope:

`Node`, `NodeJSON`, `Block`, `BlockJSON`, `Inline`, `InlineJSON`, `Text`, `TextJSON`, `Mark`, `MarkJSON`, `Leaf`, `LeafJSON`.

## API

- `default` export — `SlateRenderer` React component.
- `Value` — `Value.fromJSON(valueJSON)` converts a JSON document to a renderable value.
- `RenderUtils` — `renderToArray`, type guards (`isBlock`, `isInline`, `isText`, `isBlockType`, `isInlineType`, `isNodeType`, JSON variants), and `getData`.
- Types — `ValueType`, `ValueJSON`, `Document`, `Node`, `Block`, `Inline`, `Text`, `Mark`, `Leaf`, and their JSON variants, all generic over an optional scope.

## Development

```bash
pnpm install
pnpm build        # esbuild bundles (ESM + CJS) and emits .d.ts into dist/
pnpm test:ts      # type-check
pnpm test:unit    # jest tests
```

### Releases

```bash
# Regular releases (bumps package.json, commits, tags with the matching
# CHANGELOG.md section as the annotated tag message, then publishes)
pnpm release:tag:patch
pnpm release:tag:minor
pnpm release:tag:major

# Publish the current version (tags v<version> with its CHANGELOG.md section)
pnpm release:publish

# Canary release: publishes <current_version>-canary-<random-word>
# under the "canary" dist-tag, then restores package.json
pnpm release:canary
```

## License

MIT
