import { useState } from 'react';
import { useStore } from '../store';
import { X, Trash2, Edit2, Check } from 'lucide-react';

interface DatabaseManagerProps {
  onClose: () => void;
}

export default function DatabaseManager({ onClose }: DatabaseManagerProps) {
  const { partsDatabase, addPart, updatePart, deletePart } = useStore();
  
  const [dwg, setDwg] = useState('');
  const [product, setProduct] = useState('');
  const [dwgPart, setDwgPart] = useState('');
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDwg, setEditDwg] = useState('');
  const [editProduct, setEditProduct] = useState('');
  const [editDwgPart, setEditDwgPart] = useState('');

  const handleAdd = () => {
    if (!dwg.trim()) return;
    addPart({ dwg: dwg.trim(), product: product.trim(), dwgPart: dwgPart.trim() });
    setDwg('');
    setProduct('');
    setDwgPart('');
  };

  const startEdit = (part: any) => {
    setEditingId(part.id);
    setEditDwg(part.dwg);
    setEditProduct(part.product);
    setEditDwgPart(part.dwgPart);
  };

  const handleSaveEdit = () => {
    if (editingId && editDwg.trim()) {
      updatePart(editingId, { dwg: editDwg.trim(), product: editProduct.trim(), dwgPart: editDwgPart.trim() });
      setEditingId(null);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ width: '900px', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 className="modal-title" style={{ marginBottom: 0 }}>Material Code Database</h2>
          <button className="tool-btn" style={{ width: 'auto', padding: 0 }} onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Add new part form */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', padding: '15px', backgroundColor: 'var(--bg-dark)', borderRadius: '8px' }}>
          <input 
            type="text" 
            placeholder="Dwg (Code)" 
            value={dwg} 
            onChange={(e) => setDwg(e.target.value)} 
            style={{ flex: 1, padding: '8px', background: 'transparent', color: 'white', border: '1px solid var(--border-color)', borderRadius: '4px' }}
          />
          <input 
            type="text" 
            placeholder="Product (e.g. ซักผ้า)" 
            value={product} 
            onChange={(e) => setProduct(e.target.value)} 
            style={{ flex: 1, padding: '8px', background: 'transparent', color: 'white', border: '1px solid var(--border-color)', borderRadius: '4px' }}
          />
          <input 
            type="text" 
            placeholder="Dwg Part" 
            value={dwgPart} 
            onChange={(e) => setDwgPart(e.target.value)} 
            style={{ flex: 1, padding: '8px', background: 'transparent', color: 'white', border: '1px solid var(--border-color)', borderRadius: '4px' }}
          />
          <button className="btn-primary" onClick={handleAdd}>Add</button>
        </div>

        {/* Table of parts */}
        <div style={{ flex: 1, overflowY: 'auto', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-dark)', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '12px' }}>Dwg (Code)</th>
                <th style={{ padding: '12px' }}>Product</th>
                <th style={{ padding: '12px' }}>Dwg Part</th>
                <th style={{ padding: '12px', width: '100px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {(partsDatabase || []).map((part) => (
                <tr key={part.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  {editingId === part.id ? (
                    <>
                      <td style={{ padding: '8px' }}>
                        <input type="text" value={editDwg} onChange={(e) => setEditDwg(e.target.value)} style={{ width: '100%', padding: '4px 8px', background: 'var(--bg-panel)', color: 'white', border: '1px solid var(--primary)', borderRadius: '4px', fontFamily: 'monospace' }} />
                      </td>
                      <td style={{ padding: '8px' }}>
                        <input type="text" value={editProduct} onChange={(e) => setEditProduct(e.target.value)} style={{ width: '100%', padding: '4px 8px', background: 'var(--bg-panel)', color: 'white', border: '1px solid var(--primary)', borderRadius: '4px' }} />
                      </td>
                      <td style={{ padding: '8px' }}>
                        <input type="text" value={editDwgPart} onChange={(e) => setEditDwgPart(e.target.value)} style={{ width: '100%', padding: '4px 8px', background: 'var(--bg-panel)', color: 'white', border: '1px solid var(--primary)', borderRadius: '4px', fontFamily: 'monospace' }} />
                      </td>
                      <td style={{ padding: '8px' }}>
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <button className="btn-primary" style={{ padding: '4px', width: 'auto' }} onClick={handleSaveEdit}>
                            <Check size={18} />
                          </button>
                          <button className="tool-btn danger" style={{ padding: '4px', width: 'auto' }} onClick={() => setEditingId(null)}>
                            <X size={18} />
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td style={{ padding: '12px', fontFamily: 'monospace' }}>{part.dwg}</td>
                      <td style={{ padding: '12px' }}>{part.product}</td>
                      <td style={{ padding: '12px', fontFamily: 'monospace' }}>{part.dwgPart}</td>
                      <td style={{ padding: '12px' }}>
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <button className="btn-secondary" style={{ padding: '4px', width: 'auto', border: 'none' }} onClick={() => startEdit(part)}>
                            <Edit2 size={18} />
                          </button>
                          <button className="tool-btn danger" style={{ padding: '4px', width: 'auto' }} onClick={() => deletePart(part.id)}>
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
              {(partsDatabase || []).length === 0 && (
                <tr>
                  <td colSpan={4} style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No records found.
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
