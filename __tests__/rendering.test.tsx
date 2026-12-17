import React from 'react';
import renderer from 'react-test-renderer';
import SlateRenderer, { Value, RenderUtils } from '../src';
import renderNode from './renderNode';
import renderEditor from './renderEditor';

const valueJSON = {
  document: {
    nodes: [
      {
        object: 'block',
        type: 'paragraph',
        nodes: [
          {
            object: 'text',
            leaves: [
              {
                text: 'Hello World',
              },
            ],
          },
        ],
      },
    ],
  },
};

it('renders correctly', () => {
  const value = Value.fromJSON(valueJSON as any);
  const component = <SlateRenderer value={value} renderNode={renderNode as any} />;
  const tree = renderer.create(component).toJSON();
  expect(tree).toMatchSnapshot();
});

it('renders renderEditor', () => {
  const value = Value.fromJSON(valueJSON as any);
  const component = (
    <SlateRenderer
      value={value}
      renderNode={renderNode as any}
      renderEditor={renderEditor as any}
    />
  );
  const tree = renderer.create(component).toJSON();

  expect(tree).toMatchSnapshot();
});

it('renders renderToArray', () => {
  const value = Value.fromJSON(valueJSON as any);
  const blocks = RenderUtils.renderToArray({ value, renderNode: renderNode as any, renderEditor: renderEditor as any });
  const trees = blocks.map((block: any) => renderer.create(block).toJSON());

  expect(trees).toMatchSnapshot();
});
