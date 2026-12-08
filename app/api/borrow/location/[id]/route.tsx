import { currentUser, publicUserSelect } from "@/lib/authz";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// ดึงรายการยืมของห้องตาม locationid
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const me = await currentUser();
  try {
    const { id } = await context.params;

    // หน้าห้องเปิดดูได้โดยไม่ต้องเข้าสู่ระบบ และต้องใช้ยอดที่ยังค้างคืนเพื่อคำนวณ "พร้อมให้ยืม" ให้ตรง
    // ผู้ที่ยังไม่เข้าสู่ระบบจึงได้เฉพาะยอดค้างคืนรายครุภัณฑ์ — ไม่มีข้อมูลผู้ยืม หมายเหตุ หรือประวัติที่คืนแล้ว
    if (!me) {
      const outstanding = await prisma.borrow.findMany({
        where: { borrowLocationId: id, ReturnStatus: "w" },
        select: {
          id: true,
          assetId: true,
          valueBorrow: true,
          ReturnStatus: true,
          asset: { select: { assetid: true, name: true } },
        },
      });
      return NextResponse.json(outstanding, { status: 200 });
    }

    // ดึงข้อมูลจากฐานข้อมูลตาม locationid
    const borrowList = await prisma.borrow.findMany({
      where: { borrowLocationId: id },
      include: {
        user: { select: publicUserSelect },
        asset: true,
        borrowLocation: true,
      },
    });

    return NextResponse.json(borrowList, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching borrow history' }, { status: 500 });
  }
}
