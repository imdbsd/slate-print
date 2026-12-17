import type {
  ValueJSON,
  Value,
  Data,
  DataJSON,
  Document,
  DocumentJSON,
  BlockJSON,
  Block,
  TextJSON,
  Node,
  NodeJSON,
  LeafJSON,
  Leaf,
  MarkJSON,
  Mark,
} from './types';
import {generateKey} from './utils';

export const getTextFromTextNode = (text: TextJSON): string =>
  text.leaves.reduce(
    (textStr: string, leaf: LeafJSON) => textStr + (leaf.text || ''),
    ''
  );

export const getTextFromNode = (node: NodeJSON): string =>
  node.object === 'text'
    ? getTextFromTextNode(node as TextJSON)
    : Array.isArray((node as any).nodes)
      ? (node as any).nodes.reduce(
          (textStr: string, n: NodeJSON) =>
            textStr +
            (n.object === 'text'
              ? getTextFromTextNode(n as TextJSON)
              : getTextFromNode(n)),
          ''
        )
      : '';

const getDataFromJSON = (dataJSON?: DataJSON | null): Data =>
  dataJSON
    ? new Map(Object.entries(dataJSON) as Array<[string, unknown]>)
    : new Map();

const getBlockFromJSON = (blockJSON: BlockJSON): Block =>
  ({
    object: 'block',
    type: blockJSON.type,
    key: generateKey(),
    data: getDataFromJSON(blockJSON.data),
    nodes: blockJSON.nodes && blockJSON.nodes.map(getNodeFromJSON as any),
    get text() {
      return getTextFromNode(blockJSON as any);
    },
  }) as Block;

const getMarkFromJSON = (markJSON: MarkJSON): Mark => ({
  key: generateKey(),
  type: markJSON.type,
  data: getDataFromJSON(markJSON.data),
});

const getLeafFromJSON = (leafJSON: LeafJSON): Leaf =>
  ({
    key: generateKey(),
    text: leafJSON.text,
    marks: leafJSON.marks && leafJSON.marks.map(getMarkFromJSON),
  }) as Leaf;

const getNodeFromJSON = (nodeJSON: NodeJSON): Node => {
  switch (nodeJSON.object) {
    case 'block':
      return getBlockFromJSON(nodeJSON as BlockJSON) as any;
    case 'inline':
      return {
        object: 'inline',
        type: (nodeJSON as any).type,
        key: generateKey(),
        data: getDataFromJSON((nodeJSON as any).data),
        nodes:
          (nodeJSON as any).nodes &&
          (nodeJSON as any).nodes.map(getNodeFromJSON),
        get text() {
          return getTextFromNode(nodeJSON as any);
        },
      } as any;
    case 'text':
    default: {
      const leaves = (nodeJSON as TextJSON).leaves.map(getLeafFromJSON);
      return {
        object: 'text',
        key: generateKey(),
        leaves,
        get text() {
          return getTextFromNode(nodeJSON as any);
        },
        get marks() {
          return leaves.reduce(
            (marks: any[], leaf: any) => marks.concat(leaf.marks || []),
            []
          );
        },
      } as any;
    }
  }
};

const getDocumentFromJSON = (documentJSON: DocumentJSON): Document =>
  ({
    object: 'document',
    key: generateKey(),
    data: getDataFromJSON(documentJSON.data),
    nodes: documentJSON.nodes && documentJSON.nodes.map(getBlockFromJSON),
  }) as Document;

export default {
  fromJSON: (valueJSON: ValueJSON): Value => ({
    object: 'value',
    key: generateKey(),
    data: getDataFromJSON(valueJSON.data),
    document: valueJSON.document && getDocumentFromJSON(valueJSON.document),
  }),
};
