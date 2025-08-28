import React, { useState, useCallback } from 'react';

function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState('');

  const handleChangeColor = useCallback(function (event:any) {
    setSelectedColor(event.target.value);
  }, []);

  return (
    <div>
      <label>
        Màu người dùng chọn:
        <input
          type="color"
          value={selectedColor}
          onChange={handleChangeColor}
          style={{ marginLeft: '10px' }}
        />
      </label>
      <div style={{ marginTop: '20px' }}>
        <div>Màu hiển thị:</div>
        <div
          style={{
            width: '200px',
            height: '100px',
            backgroundColor: selectedColor || '#ffffff',
            border: '1px solid #ccc',
            marginTop: '10px'
          }}
        />
      </div>
    </div>
  );
}

export default ColorPicker;
