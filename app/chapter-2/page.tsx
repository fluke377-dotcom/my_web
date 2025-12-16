"use client";

import Link from "next/link";

export default function Chapter2() {
  return (
    <div className="min-h-screen w-full bg-gray-100 p-5">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">

        {/* หัวข้อ */}
        <h1 className="text-3xl font-bold mb-4">บทที่ 2 : การกำหนดเส้นทางและ IP</h1>

        {/* เนื้อหา */}
        <p className="mb-4 leading-7">
          บทนี้กล่าวถึงพื้นฐานของการกำหนดเส้นทางข้อมูลในระบบเครือข่าย 
          การทำงานของโปรโตคอล Routing การกำหนดหมายเลข IP Address 
          รวมถึงวิธีการวางโครงสร้างเครือข่ายให้ทำงานได้อย่างถูกต้องและมีประสิทธิภาพ
        </p>

        <h2 className="text-xl font-semibold mt-6">หัวข้อสำคัญภายในบทนี้:</h2>

        <ul className="list-disc ml-6 mt-3 leading-7">
          <li>ความหมายและประเภทของ IP Address (IPv4 / IPv6)</li>
          <li>การกำหนด Subnet Mask และ Network</li>
          <li>Default Gateway คืออะไรและทำงานอย่างไร</li>
          <li>Static Routing และ Dynamic Routing</li>
          <li>โปรโตคอล Routing เช่น RIP, OSPF, BGP</li>
          <li>การตรวจสอบเส้นทางด้วยคำสั่ง tracert / traceroute</li>
        </ul>

        <p className="mt-4 leading-7">
          การเข้าใจโครงสร้าง IP Address และวิธีการกำหนดเส้นทางจะช่วยให้สามารถออกแบบ 
          แก้ไข และตรวจสอบระบบเครือข่ายได้อย่างเป็นระบบ ลดปัญหาการสื่อสารภายในเครือข่าย 
          และทำให้การเชื่อมต่อมีประสิทธิภาพมากยิ่งขึ้น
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
