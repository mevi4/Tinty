import React, { useState, useEffect } from 'react';
import ColorPicker from './components/ColorPicker/ColorPicker';
import PaletteList from './components/PaletteList/PaletteList';
import { paletteAPI } from './services/api';
import './App.css';

function App() {
  const [selectedColor, setSelectedColor] = useState('#3b82f6');
  const [palettes, setPalettes] = useState([]);
  const [paletteName, setPaletteName] = useState('');
  const [harmonyType, setHarmonyType] = useState('monochromatic');
  const [loading, setLoading] = useState(false);

  // Загружаем палитры при монтировании компонента
  useEffect(() => {
    loadPalettes();
  }, []);

  const loadPalettes = async () => {
    try {
      const response = await paletteAPI.getAll();
      setPalettes(response.data);
    } catch (error) {
      console.error('Ошибка загрузки палитр:', error);
    }
  };

  const generateColors = (baseColor, type) => {
    // Упрощенная генерация цветов на основе базового цвета
    const colors = [baseColor];
    
    switch (type) {
      case 'monochromatic':
        colors.push(
          baseColor.replace(/#(\w{2})(\w{2})(\w{2})/, '#$1' + '99' + '$3'),
          baseColor.replace(/#(\w{2})(\w{2})(\w{2})/, '#$1' + '33' + '$3')
        );
        break;
      case 'analogous':
        colors.push('#ff6b6b', '#4ecdc4');
        break;
      case 'complementary':
        colors.push('#ff6b6b', '#45b7d1');
        break;
      default:
        colors.push('#cccccc', '#888888');
    }
    
    return colors;
  };

  const handleSavePalette = async () => {
    if (!paletteName.trim()) {
      alert('Введите название палитры');
      return;
    }

    setLoading(true);
    try {
      const colors = generateColors(selectedColor, harmonyType);
      
      await paletteAPI.create({
        name: paletteName,
        colors: colors,
        harmonyType: harmonyType
      });
      
      setPaletteName('');
      loadPalettes(); // Перезагружаем список
      alert('Палитра сохранена!');
    } catch (error) {
      console.error('Ошибка сохранения:', error);
      alert('Ошибка сохранения палитры');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header style={{ 
        backgroundColor: '#2c3e50', 
        color: 'white', 
        padding: '20px', 
        textAlign: 'center' 
      }}>
        <h1>🎨 Tinty - Генератор цветовых палитр</h1>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '20px', 
        padding: '20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Левая колонка - создание палитры */}
        <div>
          <ColorPicker 
            color={selectedColor} 
            onColorChange={setSelectedColor} 
          />
          
          <div style={{ 
            padding: '20px', 
            border: '1px solid #ddd', 
            borderRadius: '8px',
            marginTop: '20px'
          }}>
            <h3>Создать палитру</h3>
            
            <div style={{ marginBottom: '15px' }}>
              <label>Название палитры: </label>
              <input
                type="text"
                value={paletteName}
                onChange={(e) => setPaletteName(e.target.value)}
                placeholder="Введите название"
                style={{ 
                  marginLeft: '10px', 
                  padding: '8px', 
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  width: '200px'
                }}
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label>Тип гармонии: </label>
              <select
                value={harmonyType}
                onChange={(e) => setHarmonyType(e.target.value)}
                style={{ 
                  marginLeft: '10px', 
                  padding: '8px', 
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
              >
                <option value="monochromatic">Монохромная</option>
                <option value="analogous">Аналогичная</option>
                <option value="complementary">Комплементарная</option>
              </select>
            </div>
            
            <button 
              onClick={handleSavePalette}
              disabled={loading}
              style={{
                padding: '10px 20px',
                backgroundColor: loading ? '#6c757d' : '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Сохранение...' : 'Сохранить палитру'}
            </button>
          </div>
        </div>

        {/* Правая колонка - список палитр */}
        <div>
          <PaletteList palettes={palettes} />
        </div>
      </div>
    </div>
  );
}

export default App;