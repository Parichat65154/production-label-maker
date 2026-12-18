import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface PartRecord {
  id: string;
  dwg: string; // Material Code
  product: string;
  dwgPart: string;
}

interface FormState {
  supplierCode: string;
  materialCode: string;
  productionDate: string; // Expected format: YYMMDD or DDMMYY (length 6)
  reservedNumber: string;
  startSerialNumber: string;
  quantity: string;
  
  partsDatabase: PartRecord[];
  
  setField: (field: keyof Omit<FormState, 'setField' | 'addPart' | 'updatePart' | 'deletePart'>, value: any) => void;
  addPart: (part: Omit<PartRecord, 'id'>) => void;
  updatePart: (id: string, part: Partial<Omit<PartRecord, 'id'>>) => void;
  deletePart: (id: string) => void;
}

// ข้อมูลตัวอย่างสำหรับสาธิต (sample data only, not real part numbers)
const initialParts: PartRecord[] = [
  { id: '1', dwg: '10000001', product: 'Sample Part A', dwgPart: 'P-DEMO-001' },
  { id: '2', dwg: '10000002', product: 'Sample Part B', dwgPart: 'P-DEMO-002' },
  { id: '3', dwg: '10000003', product: 'Sample Part C', dwgPart: 'P-DEMO-003' },
  { id: '4', dwg: '10000004', product: 'Sample Part D', dwgPart: 'P-DEMO-004' },
  { id: '5', dwg: '10000005', product: 'Sample Part E', dwgPart: 'P-DEMO-005' },
  { id: '6', dwg: '10000006', product: 'Sample Part F', dwgPart: 'P-DEMO-006' },
];

export const useStore = create<FormState>()(
  persist(
    (set) => ({
      supplierCode: '12345678',
      materialCode: '10000001',
      productionDate: '260824',
      reservedNumber: '00',
      startSerialNumber: '00001',
      quantity: '9',
      partsDatabase: initialParts,
      
      setField: (field, value) => set({ [field]: value }),
      
      addPart: (part) => set((state) => ({
        partsDatabase: [...(state.partsDatabase || []), { ...part, id: Date.now().toString() + Math.random().toString(36).substring(2, 9) }]
      })),
      
      updatePart: (id, updatedPart) => set((state) => ({
        partsDatabase: (state.partsDatabase || []).map(p => p.id === id ? { ...p, ...updatedPart } : p)
      })),
      
      deletePart: (id) => set((state) => ({
        partsDatabase: state.partsDatabase.filter(p => p.id !== id)
      })),
    }),
    {
      name: 'label-maker-storage', // unique name
      version: 1,
      migrate: (persistedState: any, version) => {
        if (version === 0) {
          // Clear product field for all existing items to match the new requirement
          if (persistedState.partsDatabase) {
            persistedState.partsDatabase = persistedState.partsDatabase.map((p: any) => ({
              ...p,
              product: ''
            }));
          }
        }
        return persistedState;
      },
      merge: (persistedState: any, currentState) => ({
        ...currentState,
        ...persistedState,
        partsDatabase: persistedState.partsDatabase || currentState.partsDatabase,
      }),
      partialize: (state) => ({ partsDatabase: state.partsDatabase }), // Only save the database to localStorage
    }
  )
);
