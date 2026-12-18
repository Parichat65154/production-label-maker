import { useState } from 'react';
import { useStore } from './store';
import LabelCard from './components/LabelCard';
import DatabaseManager from './components/DatabaseManager';
import MaterialPicker from './components/MaterialPicker';
import { Printer, Database, List } from 'lucide-react';

function App() {
  const { supplierCode, materialCode, productionDate, reservedNumber, startSerialNumber, quantity, partsDatabase, setField } = useStore();
  const [showDb, setShowDb] = useState(false);
  const [showPicker, setShowPicker] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  // Generate data based on start serial and material code
  const generateLabelData = () => {
    const startNum = parseInt(startSerialNumber, 10) || 1;
    let qty = parseInt(quantity, 10) || 9;
    
    let isRange = false;
    let matStartNum = 0;
    let matStrLength = 8;

    if (materialCode.includes('-')) {
      const parts = materialCode.split('-');
      if (parts.length === 2 && !isNaN(Number(parts[0])) && !isNaN(Number(parts[1]))) {
        matStartNum = parseInt(parts[0], 10);
        const matEndNum = parseInt(parts[1], 10);
        if (matEndNum >= matStartNum) {
          qty = matEndNum - matStartNum + 1; // Override quantity if it's a range
          isRange = true;
          matStrLength = parts[0].length;
        }
      }
    }

    if (qty > 500) {
      qty = 500;
    }

    return Array.from({ length: qty }).map((_, i) => {
      const serial = String(startNum + i);
      const mat = isRange ? String(matStartNum + i).padStart(matStrLength, '0') : materialCode;
      return { serial, mat };
    });
  };

  const labelData = generateLabelData();

  // Chunk data into arrays of 9 (per page)
  const chunkedData = [];
  for (let i = 0; i < labelData.length; i += 9) {
    chunkedData.push(labelData.slice(i, i + 9));
  }

  return (
    <div className="app-container">
      {/* Topbar */}
      <header className="topbar no-print">
        <div className="logo">Production Label Generator</div>
        <div className="topbar-actions">
          {/* Actions moved to sidebar */}
        </div>
      </header>

      {/* Main content */}
      <div className="main-content">
        
        {/* Left Form */}
        <div className="sidebar form-sidebar no-print">
          <h3 style={{marginBottom: '20px'}}>Label Settings</h3>
          
          <div className="form-group">
            <label>Supplier Code (8 หลัก) - คงที่</label>
            <input 
              type="text" 
              value={supplierCode} 
              maxLength={8}
              readOnly
              style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-muted)' }}
            />
          </div>

          <div className="form-group">
            <label>Material Code (8 หลัก หรือใส่ช่วงเลข)</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="text" 
                value={materialCode} 
                list="parts-list"
                onChange={(e) => setField('materialCode', e.target.value)} 
                placeholder="พิมพ์เอง หรือกดปุ่มด้านขวา"
                style={{ flex: 1 }}
              />
              <button 
                className="btn-secondary" 
                style={{ padding: '0 12px', height: 'auto', display: 'flex', alignItems: 'center' }} 
                onClick={() => setShowPicker(true)}
                title="เลือกจากฐานข้อมูล"
              >
                <List size={18} />
              </button>
            </div>
            <datalist id="parts-list">
              {(partsDatabase || []).map(part => (
                <option key={part.id} value={part.dwg}>{part.product} ({part.dwgPart})</option>
              ))}
            </datalist>
          </div>

          <div className="form-group">
            <label>Production Date (6 หลัก)</label>
            <input 
              type="text" 
              placeholder="YYMMDD or DDMMYY"
              value={productionDate} 
              maxLength={6}
              onChange={(e) => setField('productionDate', e.target.value)} 
            />
          </div>

          <div className="form-group">
            <label>Reserved Number (2 หลัก) - คงที่</label>
            <input 
              type="text" 
              value={reservedNumber} 
              maxLength={2}
              readOnly
              style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-muted)' }}
            />
          </div>

          <div className="form-group">
            <label>Start Serial No. (5 หลัก)</label>
            <input 
              type="number" 
              value={startSerialNumber} 
              onChange={(e) => setField('startSerialNumber', e.target.value)} 
            />
          </div>

          <div className="form-group">
            <label>จำนวนดวงที่ต้องการพิมพ์ (Quantity)</label>
            <input 
              type="number" 
              max="500"
              value={quantity} 
              onChange={(e) => {
                let val = parseInt(e.target.value, 10);
                if (val > 500) {
                  setField('quantity', '500');
                } else {
                  setField('quantity', e.target.value);
                }
              }} 
              disabled={materialCode.includes('-')}
              style={{ opacity: materialCode.includes('-') ? 0.5 : 1 }}
            />
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button className="btn-secondary" onClick={() => setField('quantity', '9')} disabled={materialCode.includes('-')}>9 ดวง (1 หน้า)</button>
              <button className="btn-secondary" onClick={() => setField('quantity', '54')} disabled={materialCode.includes('-')}>54 ดวง (6 หน้า)</button>
              <button className="btn-secondary" onClick={() => setField('quantity', '100')} disabled={materialCode.includes('-')}>100 ดวง (12 หน้า)</button>
            </div>
            <small style={{display: 'block', marginTop: '10px', color: '#888'}}>
              {materialCode.includes('-') 
                ? 'คำนวณจำนวนดวงอัตโนมัติตามช่วงของ Material Code' 
                : 'ระบบจะแบ่งเป็น 9 ดวงต่อ 1 หน้า A4 อัตโนมัติ'}
            </small>
          </div>

          <div style={{ marginTop: '30px', display: 'flex', gap: '10px' }}>
            <button className="btn-secondary" onClick={() => setShowDb(true)} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', padding: '12px' }}>
              <Database size={18} />
              <span>Database</span>
            </button>
            <button className="btn-primary" onClick={handlePrint} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', padding: '12px' }}>
              <Printer size={18} />
              <span>Print A4</span>
            </button>
          </div>
        </div>

        {/* Right Preview */}
        <div className="canvas-wrapper" style={{ flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
          {chunkedData.map((pageData, pageIndex) => (
            <div key={pageIndex} className="a4-paper">
              {pageData.map((data, idx) => (
                <LabelCard 
                  key={idx}
                  supplierCode={supplierCode}
                  materialCode={data.mat}
                  productionDate={productionDate}
                  reservedNumber={reservedNumber}
                  serialNumber={data.serial}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {showDb && <DatabaseManager onClose={() => setShowDb(false)} />}
      {showPicker && <MaterialPicker onClose={() => setShowPicker(false)} onSelect={(dwg) => setField('materialCode', dwg)} />}
    </div>
  );
}

export default App;
