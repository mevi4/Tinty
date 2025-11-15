import React from 'react';
import PaletteCard from '../PaletteCard/PaletteCard';

function PaletteList({ palettes }) {
  if (!palettes || palettes.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <p>Палитры не найдены</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h3>Сохраненные палитры</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '10px' }}>
        {palettes.map(palette => (
          <PaletteCard key={palette.id} palette={palette} />
        ))}
      </div>
    </div>
  );
}

export default PaletteList;