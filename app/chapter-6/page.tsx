"use client";

import Link from "next/link";

export default function Chapter6() {
  return (
    <div className="min-h-screen w-full bg-gray-100 p-5">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">

        {/* หัวข้อ */}
        <h1 className="text-3xl font-bold mb-4">บทที่ 6 : ประยุกต์ใช้ในองค์กร</h1>

        {/* เนื้อหา */}
        <p className="mb-4 leading-7">
          บทนี้กล่าวถึงการนำเทคโนโลยีและระบบคอมพิวเตอร์มาใช้ในองค์กรเพื่อเพิ่มประสิทธิภาพ
          ทั้งในด้านการบริหาร การสื่อสาร การจัดการข้อมูล และการสนับสนุนกระบวนการทำงานต่าง ๆ 
          เพื่อช่วยให้การดำเนินงานขององค์กรเป็นไปอย่างรวดเร็ว ถูกต้อง และมีมาตรฐานมากยิ่งขึ้น
        </p>

        <h2 className="text-xl font-semibold mt-6">หัวข้อสำคัญภายในบทนี้:</h2>

        <ul className="list-disc ml-6 mt-3 leading-7">
          <li>การใช้ระบบสารสนเทศเพื่อการบริหาร (MIS)</li>
          <li>การใช้เทคโนโลยีช่วยในการสื่อสารภายในองค์กร</li>
          <li>การจัดการฐานข้อมูลและข้อมูลลูกค้า</li>
          <li>การใช้ระบบอัตโนมัติ (Automation) เพื่อเพิ่มประสิทธิภาพ</li>
          <li>การรักษาความปลอดภัยของระบบสารสนเทศในองค์กร</li>
        </ul>

        <p className="mt-4 leading-7">
          การประยุกต์ใช้เทคโนโลยีในองค์กรอย่างเหมาะสมจะช่วยเพิ่มความรวดเร็วในการทำงาน 
          ลดข้อผิดพลาด เพิ่มความปลอดภัยของข้อมูล และรองรับการเติบโตขององค์กรในอนาคตได้ดียิ่งขึ้น
        </p>

        {/* ปุ่มกลับหน้าหลัก */}
        <div className="mt-8">
          <Link
            href="/"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            ⬅ กลับหน้าหลัก
          </Link>
        </div>

      </div>
    </div>
  );
}
