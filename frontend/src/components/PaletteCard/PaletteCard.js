import React from 'react';

function PaletteCard({ palette }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      margin: '10px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h4>{palette.name}</h4>
      <p>Тип: {palette.harmonyType}</p>
      <div style={{ display: 'flex', gap: '5px', marginTop: '10px' }}>
        {palette.colors.map((color, index) => (
          <div
            key={index}
            style={{
              width: '40px',
              height: '40px',
              backgroundColor: color,
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
            title={color}
          />
        ))}
      </div>
      <small>Создано: {new Date(palette.createdAt).toLocaleDateString()}</small>
    </div>
  );
}

export default PaletteCard;