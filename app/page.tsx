import Link from "next/link";
import { IconArrowRight, IconAsset, IconClock, IconReturn } from "./component/ui/icons";
import { LogoBadge } from "./component/ui/Logo";

// ไม่ตั้ง title ที่นี่ — template ของ layout ไม่ครอบ page ใน segment เดียวกัน
// หน้าแรกจึงใช้ค่าเริ่มต้น "ทะเบียนครุภัณฑ์ · StuffNext" เพื่อให้ชื่อระบบขึ้นบนแท็บ

const drawers = [
  {
    href: "/home",
    address: "/home",
    title: "ยืมของจากห้อง",
    description: "เลือกห้อง ดูของที่อยู่ในห้องนั้น แล้วยืมย้ายไปห้องอื่น",
    icon: <IconReturn size={20} />,
  },
  {
    href: "/allasset",
    address: "/allasset",
    title: "ค้นครุภัณฑ์ทุกห้อง",
    description: "ค้นหาด้วยชื่อหรือประเภท แล้วดูว่าของชิ้นนั้นกระจายอยู่ห้องไหนบ้าง",
    icon: <IconAsset size={20} />,
  },
  {
    href: "/profile/history",
    address: "/profile/history",
    title: "คืนของ และดูสถานะรายการ",
    description: "รายการที่ยืมไป วันที่ต้องคืน และสถานะการตรวจสอบของแอดมิน",
    icon: <IconClock size={20} />,
  },
];

/** เครื่องหมายที่ใช้ซ้ำทุกหน้า — สีและขีดชุดเดียวกับ TickBar */
const legend = [
  {
    mark: <span className="tag-strip font-mono">รหัส</span>,
    title: "แถบรหัส",
    description: "รหัสครุภัณฑ์หรือชื่อห้อง ขึ้นต้นทุกแถว ใช้ค้นหาและอ้างอิง",
  },
  {
    mark: <Ticks count={4} />,
    title: "พร้อมใช้งาน",
    description: "อยู่ในห้องและยืมได้ทันที",
  },
  {
    mark: <Ticks count={2} tone="out" />,
    title: "ถูกยืมออก",
    description: "ย้ายไปห้องอื่นแล้ว ยังไม่ได้คืน",
  },
  {
    mark: <Ticks count={2} tone="none" />,
    title: "ใช้งานไม่ได้",
    description: "ชำรุดหรือรอซ่อม ไม่นับเป็นของที่ยืมได้",
  },
];

function Ticks({ count, tone }: { count: number; tone?: "out" | "none" }) {
  return (
    <span className="flex items-end gap-[2px]" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={`tick${tone ? ` tick--${tone}` : ""}`} />
      ))}
    </span>
  );
}

export default function Landing() {
  return (
    <>
      {/* หน้าลิ้นชักใบใหญ่ — ป้ายทะเบียนของทั้งระบบ */}
      <section className="border-b border-edge bg-plate">
        <div className="mx-auto grid max-w-rail gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <h1 className="text-[2.25rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-[3rem] lg:text-[3.5rem]">
              ทะเบียนครุภัณฑ์
              <span className="mt-1 block text-ink-2">ที่รู้ว่าของอยู่ห้องไหน</span>
            </h1>
            <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink-2">
              StuffNext เก็บทะเบียนโดยยึดห้องเป็นหลัก เพราะครุภัณฑ์ไม่ได้อยู่ในคลังกลาง
              แต่กระจายอยู่ตามห้อง ระบบนี้บอกได้ว่าของแต่ละชิ้นอยู่ห้องไหน
              เหลือให้ยืมกี่ชิ้น และใครยืมไปเมื่อไร โดยที่ยอดของทั้งสองห้องยังตรงกันเสมอ
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/home"
                className="inline-flex h-11 items-center gap-2 rounded border border-ink bg-ink px-4 text-base font-medium text-plate shadow-plate transition-colors duration-[var(--dur)] hover:bg-[#2c3032]"
              >
                เริ่มที่รายชื่อห้อง
                <IconArrowRight size={17} />
              </Link>
              <Link
                href="/allasset"
                className="inline-flex h-11 items-center gap-2 rounded border border-edge-strong bg-plate px-4 text-base text-ink shadow-plate transition-colors duration-[var(--dur)] hover:border-ink"
              >
                ค้นครุภัณฑ์ทั้งหมด
              </Link>
            </div>
          </div>

          {/* แผ่นป้ายอธิบายเครื่องหมาย — ติดไว้บนหน้าลิ้นชักให้อ่านก่อนเปิด */}
          <aside aria-labelledby="legend-title" className="plate p-2">
            <div className="drawer-face px-4 pb-6 pt-4 sm:px-5">
              <h2 id="legend-title" className="text-xl font-semibold text-ink">
                วิธีอ่านป้ายทะเบียน
              </h2>
              <p className="mt-1 text-base text-ink-2">
                ทุกหน้าใช้เครื่องหมายชุดเดียวกัน หนึ่งสีมีความหมายเดียว
              </p>
            </div>

            <dl className="divide-y divide-edge px-2 sm:px-3">
              {legend.map((item) => (
                <div key={item.title} className="flex items-center gap-4 py-3">
                  <span className="flex w-16 shrink-0 justify-start">{item.mark}</span>
                  <div className="min-w-0">
                    <dt className="text-base font-medium text-ink">{item.title}</dt>
                    <dd className="text-meta text-ink-2">{item.description}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* หน้าลิ้นชักสามใบ — ทางเข้าสู่งานจริงสามอย่าง */}
      <section className="mx-auto max-w-rail px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="mb-1 text-xl font-semibold text-ink">งานที่ทำได้ที่นี่</h2>
        <p className="mb-6 text-base text-ink-2">
          ทุกอย่างเริ่มจากห้อง เพราะห้องคือที่ที่ของอยู่จริง
        </p>

        <ul className="space-y-2">
          {drawers.map((d) => (
            <li key={d.href}>
              <Link
                href={d.href}
                className="tag-row drawer-face group flex items-center gap-4 px-4 py-4 transition-shadow duration-[var(--dur)] hover:shadow-lift sm:gap-6 sm:px-6 sm:py-5"
              >
                <span className="hidden shrink-0 text-ink-2 sm:block">{d.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="tag-strip mb-1.5 font-mono">{d.address}</span>
                  <span className="block text-[1.0625rem] font-semibold text-ink">
                    {d.title}
                  </span>
                  <span className="mt-0.5 block text-base text-ink-2">{d.description}</span>
                </span>
                <IconArrowRight
                  size={20}
                  className="shrink-0 text-ink-3 transition-transform duration-[var(--dur)] group-hover:translate-x-1 group-hover:text-ink"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* แผ่นป้ายชื่อระบบ — สลักไว้ที่ขอบล่างของตู้ */}
      <footer className="border-t border-black/40 bg-rail">
        <div className="mx-auto max-w-rail px-4 py-8 sm:px-6 sm:py-10">
          <div className="flex items-center gap-2.5">
            <LogoBadge />
            <div>
              <p className="text-[0.9375rem] font-semibold leading-tight text-ink-rail">
                StuffNext
              </p>
              <p className="text-meta text-ink-rail-2">ระบบทะเบียนครุภัณฑ์ ยืม-คืนข้ามห้อง</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
