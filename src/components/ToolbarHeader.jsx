import React from 'react';
import { Toolbar } from 'primereact/toolbar';

export default function ToolbarHeader() {
  const leftContent = (
    <h2 className="titulo-toolbar">SansanMark</h2>
  );

  return (
    <Toolbar className="toolbar-personalizada" left={leftContent} />
  );
}
