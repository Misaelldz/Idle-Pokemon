import React from 'react';
import { createPortal } from 'react-dom';

export const FloatingText = ({ floats }) => {
  return createPortal(
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {floats.map(f => (
        <div
          key={f.id}
          className="float-text"
          style={{
            left: f.x,
            top: f.y,
          }}
        >
          {f.text}
        </div>
      ))}
    </div>,
    document.body
  );
};
