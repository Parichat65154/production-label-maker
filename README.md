# Production Label Generator — ระบบพิมพ์ฉลากการผลิต

เว็บแอปสร้างและพิมพ์ฉลากสินค้าสำหรับสายการผลิตของโรงงาน Polyfoam ใช้งานจริงในโรงงาน

A web app that generates production labels (barcode + QR) for a foam-moulding factory and prints them on A4 sheets.

![A4 sheet of QR labels, sample data](docs/label-sheet.jpg)

## ฟีเจอร์

- เลือกวัสดุ/สินค้าจากฐานข้อมูล Material Code แล้วสร้างฉลากอัตโนมัติ
- สร้างเลข Serial ต่อเนื่อง พร้อมวันที่ผลิต รหัสผู้ผลิต และ Drawing Part
- แสดง Barcode และ QR Code บนฉลาก
- จัดหน้าพิมพ์ A4 ได้หลายขนาด (9, 54, 100 ดวงต่อชุด)
- จัดการฐานข้อมูลวัสดุได้ในหน้าเว็บ

## เทคโนโลยี

React 19, TypeScript, Vite, Zustand, react-barcode, qrcode.react, react-rnd

## เริ่มใช้งาน

```bash
npm ci
npm run dev
```
