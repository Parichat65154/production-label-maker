import { useStore } from '../store';
import { X, CheckCircle } from 'lucide-react';

interface MaterialPickerProps {
  onClose: () => void;
  onSelect: (dwg: string) => void;
}

export default function MaterialPicker({ onClose, onSelect }: MaterialPickerProps) {
  const { partsDatabase } = useStore();

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ width: '800px', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 className="modal-title" style={{ marginBottom: 0 }}>Select Material / Product</h2>
          <button className="tool-btn" style={{ width: 'auto', padding: 0 }} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-dark)', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '12px' }}>Dwg (Code)</th>
                <th style={{ padding: '12px' }}>Product</th>
                <th style={{ padding: '12px' }}>Dwg Part</th>
                <th style={{ padding: '12px', width: '100px', textAlign: 'center' }}>Select</th>
              </tr>
            </thead>
            <tbody>
              {(partsDatabase || []).map((part) => (
                <tr key={part.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }} className="picker-row">
                  <td style={{ padding: '12px', fontFamily: 'monospace', fontWeight: 'bold' }}>{part.dwg}</td>
                  <td style={{ padding: '12px' }}>{part.product || <span style={{color: 'var(--text-muted)'}}>-</span>}</td>
                  <td style={{ padding: '12px', fontFamily: 'monospace' }}>{part.dwgPart}</td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    <button 
                      className="btn-primary" 
                      style={{ padding: '6px 12px', margin: '0 auto' }}
                      onClick={() => {
                        onSelect(part.dwg);
                        onClose();
                      }}
                    >
                      <CheckCircle size={16} />
                      <span style={{ fontSize: '0.85rem' }}>Select</span>
                    </button>
                  </td>
                </tr>
              ))}
              {(partsDatabase || []).length === 0 && (
                <tr>
                  <td colSpan={4} style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No records in database. Please add them in "Manage Database".
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
