/**
 * โลโก้ StuffNext — ป้ายทะเบียนปลายแหลม
 *
 * ป้าย = ของ (stuff) · ปลายแหลมชี้ไปข้างหน้า = ถัดไป (next)
 * ขีดสามขีดคือ TickBar ย่อส่วน: สองขีดเจาะทะลุคือของที่อยู่ในห้อง ขีดสีส้มคือของที่ถูกยืมออก
 *
 * วาดบนกริด 32 และทุกเส้นลงพิกเซลเต็มที่ขนาด 16 / 32 / 48 จึงควรใช้ขนาดที่หารด้วย 16 ลงตัว
 * ไฟล์สำหรับใช้นอกแอป: public/logo.svg (พื้นสว่าง) · public/logo-dark.svg (พื้นมืด) · public/logo-mark.svg (ตรา)
 */
const TAG_PATH =
  "M5 8H20L28 16L20 24H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" + // ตัวป้าย
  "M8 12h2v8H8ZM12 12h2v8h-2ZM16 12h2v8h-2Z" + // ช่องขีดนับ
  "M23.5 16a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0Z"; // รูร้อยป้าย

/** ตัวป้ายอย่างเดียว ใช้สีจาก currentColor — ต้องวางบนพื้นเข้ม */
export function LogoMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path fill="currentColor" fillRule="evenodd" d={TAG_PATH} />
      <rect x="16" y="12" width="2" height="8" fill="var(--tag)" />
    </svg>
  );
}

/** ตราโลโก้บนแผ่นรางเหล็ก — วางได้ทั้งบนรางและบนพื้นสว่าง */
export function LogoBadge({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded bg-rail text-ink-rail ring-1 ring-inset ring-white/25 ${className}`}
    >
      <LogoMark size={size} />
    </span>
  );
}
