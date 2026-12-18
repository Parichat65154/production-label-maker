export type ElementType = 'TEXT' | 'QRCODE' | 'BARCODE';

export interface LabelElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  content: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
}

export interface LabelConfig {
  width: number; // in mm
  height: number; // in mm
  columns: number;
  gap: number; // in mm
  leftRightMargin: number; // in mm
  upDownMargin: number; // in mm
}
