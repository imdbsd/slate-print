import React from 'react';

export default (props: any, editor: any, next: any) => {
  const { attributes, node, children } = props;
  if (node.object === 'text') {
    return next();
  }
  switch (node.type) {
    case 'paragraph':
      return <p {...attributes}>{children}</p>;
    default:
      return next();
  }
};
