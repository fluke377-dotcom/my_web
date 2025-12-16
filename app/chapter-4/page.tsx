"use client";

import Link from "next/link";

export default function Chapter4() {
  return (
    <div className="min-h-screen w-full bg-gray-100 p-5">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">

        {/* หัวข้อ */}
        <h1 className="text-3xl font-bold mb-4">บทที่ 4 : ระบบความปลอดภัย</h1>

        {/* เนื้อหา */}
        <p className="mb-4 leading-7">
          บทนี้กล่าวถึงหลักการและแนวทางการรักษาความปลอดภัยของระบบคอมพิวเตอร์ 
          รวมถึงการป้องกันข้อมูล การรักษาความลับ ความถูกต้องและความพร้อมใช้งานของข้อมูล 
          และมาตรการเพื่อป้องกันภัยคุกคามรูปแบบต่างๆ
        </p>

        <h2 className="text-xl font-semibold mt-6">หัวข้อสำคัญภายในบทนี้:</h2>

        <ul className="list-disc ml-6 mt-3 leading-7">
          <li>หลักการของความปลอดภัย CIA Triad (Confidentiality, Integrity, Availability)</li>
          <li>ระบบป้องกันการเข้าถึงข้อมูล (Access Control)</li>
          <li>การเข้ารหัสข้อมูล (Data Encryption)</li>
          <li>การตรวจสอบตัวตนและการยืนยันตัวตน (Authentication)</li>
          <li>ไฟร์วอลล์และระบบตรวจจับการบุกรุก (Firewall & IDS/IPS)</li>
          <li>ภัยคุกคามทางไซเบอร์ เช่น ไวรัส มัลแวร์ แรนซัมแวร์</li>
        </ul>

        <p className="mt-4 leading-7">
          การมีระบบความปลอดภัยที่ดีจะช่วยลดความเสี่ยงจากการถูกโจมตี 
          ป้องกันข้อมูลรั่วไหล และรักษาความมั่นคงของระบบให้ทำงานได้อย่างต่อเนื่อง 
          ซึ่งเป็นสิ่งสำคัญต่อการใช้งานคอมพิวเตอร์ทั้งในองค์กรและระดับบุคคล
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
