import React from 'react';

const renderEditor = (props: any, editor: any, next: any) => {
  const children = next();
  return <div>{children}</div>;
};

export default renderEditor;
