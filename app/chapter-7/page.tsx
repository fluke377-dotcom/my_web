"use client";

import Link from "next/link";

export default function Chapter7() {
  return (
    <div className="min-h-screen w-full bg-gray-100 p-5">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">

        {/* หัวข้อ */}
        <h1 className="text-3xl font-bold mb-4">บทที่ 7 : การบำรุงรักษาและแก้ไขปัญหา</h1>

        {/* เนื้อหา */}
        <p className="mb-4 leading-7">
          บทนี้กล่าวถึงขั้นตอนการบำรุงรักษาอุปกรณ์คอมพิวเตอร์และวิธีแก้ไขปัญหาที่พบบ่อย 
          รวมทั้งการตรวจสอบความผิดปกติของระบบ การทำความสะอาด การสำรองข้อมูล 
          และการป้องกันความเสียหายที่อาจเกิดขึ้นในอนาคต
        </p>

        <h2 className="text-xl font-semibold mt-6">หัวข้อสำคัญภายในบทนี้:</h2>

        <ul className="list-disc ml-6 mt-3 leading-7">
          <li>การบำรุงรักษาฮาร์ดแวร์ (Hardware Maintenance)</li>
          <li>การบำรุงรักษาซอฟต์แวร์ (Software Maintenance)</li>
          <li>การตรวจสอบและแก้ไขปัญหาทั่วไป</li>
          <li>การป้องกันไวรัสและมัลแวร์</li>
          <li>การสำรองข้อมูลและกู้คืนข้อมูล</li>
        </ul>

        <p className="mt-4 leading-7">
          การดูแลรักษาอุปกรณ์และระบบอย่างสม่ำเสมอ จะช่วยให้การทำงานมีประสิทธิภาพ 
          ลดปัญหาที่อาจเกิดขึ้น และช่วยยืดอายุการใช้งานของอุปกรณ์ให้ยาวนานขึ้น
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
