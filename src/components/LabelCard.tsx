import { QRCodeSVG } from 'qrcode.react';

interface LabelCardProps {
  supplierCode: string;
  materialCode: string;
  productionDate: string;
  reservedNumber: string;
  serialNumber: string;
}

export default function LabelCard({ supplierCode, materialCode, productionDate, reservedNumber, serialNumber }: LabelCardProps) {
  // Format to ensure correct lengths
  const sCode = supplierCode.padEnd(8, '0').substring(0, 8);
  const mCode = materialCode.padStart(8, '0').substring(0, 8);
  const pDate = productionDate.padEnd(6, '0').substring(0, 6);
  const rNum = reservedNumber.padEnd(2, '0').substring(0, 2);
  const sNum = serialNumber.padStart(5, '0').substring(0, 5);

  const fullCode = `${sCode}${mCode}${pDate}${rNum}${sNum}`; // 29 characters

  return (
    <div className="label-card">
      <div className="qr-container">
        <QRCodeSVG value={fullCode} size={150} level="H" />
      </div>
      <div className="text-container">
        <div className="text-line material-line">
          <span className="value">{mCode}</span>
        </div>
        <div className="text-line date-line">
          <span className="value">{pDate}</span>
        </div>
      </div>
    </div>
  );
}
