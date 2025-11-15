import React from 'react';
import { HexColorPicker } from 'react-colorful';

function ColorPicker({ color, onColorChange }) {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h3>Выберите цвет</h3>
      <HexColorPicker color={color} onChange={onColorChange} />
      <div style={{ 
        marginTop: '10px', 
        padding: '10px',
        backgroundColor: color,
        color: '#fff',
        borderRadius: '5px',
        fontFamily: 'monospace'
      }}>
        {color}
      </div>
    </div>
  );
}

export default ColorPicker;