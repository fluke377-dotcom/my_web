"use client";

import Link from "next/link";

export default function Chapter5() {
  return (
    <div className="min-h-screen w-full bg-gray-100 p-5">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">

        {/* หัวข้อ */}
        <h1 className="text-3xl font-bold mb-4">บทที่ 5 : ออกแบบ VPN</h1>

        {/* เนื้อหา */}
        <p className="mb-4 leading-7">
          บทนี้กล่าวถึงหลักการทำงานของ VPN (Virtual Private Network) 
          รวมถึงการออกแบบระบบเครือข่ายให้สามารถเชื่อมต่อแบบปลอดภัย 
          เช่น การเข้ารหัสข้อมูล การกำหนดสิทธิ์เข้าใช้งาน และการเลือกประเภทของ VPN 
          ที่เหมาะสมกับลักษณะการใช้งานขององค์กรหรือผู้ใช้ทั่วไป
        </p>

        <h2 className="text-xl font-semibold mt-6">หัวข้อสำคัญภายในบทนี้:</h2>

        <ul className="list-disc ml-6 mt-3 leading-7">
          <li>ความหมายและหลักการทำงานของ VPN</li>
          <li>ประเภทของ VPN เช่น Site-to-Site และ Remote Access</li>
          <li>โปรโตคอลที่ใช้ในระบบ VPN เช่น IPsec, L2TP, OpenVPN</li>
          <li>การออกแบบโครงสร้างระบบ VPN ให้ปลอดภัย</li>
          <li>ข้อดี ข้อจำกัด และแนวทางเลือกใช้ VPN</li>
        </ul>

        <p className="mt-4 leading-7">
          การออกแบบ VPN อย่างถูกต้องช่วยเพิ่มความปลอดภัยในการเชื่อมต่อข้อมูล 
          ป้องกันการดักจับข้อมูล และช่วยให้องค์กรหรือผู้ใช้สามารถเข้าถึงระบบได้ 
          แม้อยู่ภายนอกสถานที่อย่างมีประสิทธิภาพ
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
