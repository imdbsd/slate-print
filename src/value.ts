import type {
  ValueJSON,
  ValueType,
  Data,
  DataJSON,
  Document,
  DocumentJSON,
  BlockJSON,
  Block,
  TextJSON,
  Text,
  Node,
  NodeJSON,
  LeafJSON,
  Leaf,
  MarkJSON,
  Mark,
} from './types';
import {generateKey} from './utils';

export const getTextFromTextNode = <TScope extends string = string>(
  text: TextJSON<TScope> | Text<TScope>
): string =>
  ((text as any).leaves || []).reduce(
    (textStr: string, leaf: LeafJSON<TScope>) =>
      textStr + ((leaf as any).text || ''),
    ''
  );

export const getTextFromNode = <TScope extends string = string>(
  node: NodeJSON<TScope> | Node<TScope>
): string => {
  const n = node as any;
  return n.object === 'text'
    ? getTextFromTextNode<TScope>(node as TextJSON<TScope>)
    : Array.isArray(n.nodes)
      ? n.nodes.reduce(
          (textStr: string, child: NodeJSON<TScope>) =>
            textStr +
            ((child as any).object === 'text'
              ? getTextFromTextNode<TScope>(child as TextJSON<TScope>)
              : getTextFromNode<TScope>(child)),
          ''
        )
      : '';
};

const getDataFromJSON = (dataJSON?: DataJSON | null): Data =>
  dataJSON
    ? new Map(Object.entries(dataJSON) as Array<[string, unknown]>)
    : new Map();

const getBlockFromJSON = <TScope extends string>(
  blockJSON: BlockJSON<TScope>
): Block<TScope> => {
  const block = blockJSON as any;
  return {
    object: 'block',
    type: block.type,
    key: generateKey(),
    data: getDataFromJSON(block.data),
    nodes:
      block.nodes &&
      block.nodes.map((node: NodeJSON<TScope>) =>
        getNodeFromJSON<TScope>(node)
      ),
    get text() {
      return getTextFromNode<TScope>(blockJSON as NodeJSON<TScope>);
    },
  } as Block<TScope>;
};

const getMarkFromJSON = <TScope extends string>(
  markJSON: MarkJSON<TScope>
): Mark<TScope> => {
  const mark = markJSON as any;
  return {
    key: generateKey(),
    type: mark.type,
    data: getDataFromJSON(mark.data),
  } as Mark<TScope>;
};

const getLeafFromJSON = <TScope extends string>(
  leafJSON: LeafJSON<TScope>
): Leaf<TScope> => {
  const leaf = leafJSON as any;
  return {
    key: generateKey(),
    text: leaf.text,
    marks:
      leaf.marks &&
      leaf.marks.map((mark: MarkJSON<TScope>) => getMarkFromJSON<TScope>(mark)),
  } as Leaf<TScope>;
};

const getNodeFromJSON = <TScope extends string>(
  nodeJSON: NodeJSON<TScope>
): Node<TScope> => {
  const node = nodeJSON as any;
  switch (node.object) {
    case 'block':
      return getBlockFromJSON<TScope>(
        nodeJSON as BlockJSON<TScope>
      ) as unknown as Node<TScope>;
    case 'inline':
      return {
        object: 'inline',
        type: node.type,
        key: generateKey(),
        data: getDataFromJSON(node.data),
        nodes:
          node.nodes &&
          node.nodes.map((child: NodeJSON<TScope>) =>
            getNodeFromJSON<TScope>(child)
          ),
        get text() {
          return getTextFromNode<TScope>(nodeJSON);
        },
      } as Node<TScope>;
    case 'text':
    default: {
      const leaves = node.leaves.map((leaf: LeafJSON<TScope>) =>
        getLeafFromJSON<TScope>(leaf)
      );
      return {
        object: 'text',
        key: generateKey(),
        leaves,
        get text() {
          return getTextFromNode<TScope>(nodeJSON);
        },
        get marks() {
          return leaves.reduce(
            (marks: any[], leaf: any) => marks.concat(leaf.marks || []),
            []
          );
        },
      } as Node<TScope>;
    }
  }
};

const getDocumentFromJSON = <TScope extends string>(
  documentJSON: DocumentJSON<TScope>
): Document<TScope> => {
  const document = documentJSON as any;
  return {
    object: 'document',
    key: generateKey(),
    data: getDataFromJSON(document.data),
    nodes:
      document.nodes &&
      document.nodes.map((block: BlockJSON<TScope>) =>
        getBlockFromJSON<TScope>(block)
      ),
  } as Document<TScope>;
};

const Value = {
  fromJSON: <TScope extends string = string>(
    valueJSON: ValueJSON<TScope>
  ): ValueType<TScope> => ({
    object: 'value',
    key: generateKey(),
    data: getDataFromJSON(valueJSON.data),
    document:
      valueJSON.document && getDocumentFromJSON<TScope>(valueJSON.document),
  }),
  getTextFromNode,
  getTextFromTextNode,
};

export default Value;
