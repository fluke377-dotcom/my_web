"use client";

import Link from "next/link";

export default function Chapter1() {
  return (
    <div className="min-h-screen w-full bg-gray-100 p-5">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">

        {/* หัวข้อ */}
        <h1 className="text-3xl font-bold mb-4">บทที่ 1 : พื้นฐานและการติดตั้งเครือข่าย</h1>

        {/* เนื้อหา */}
        <p className="mb-4 leading-7">
          บทนี้กล่าวถึงพื้นฐานของเครือข่ายคอมพิวเตอร์ ตั้งแต่ความหมาย ประเภทของเครือข่าย
          รวมถึงอุปกรณ์ที่จำเป็นสำหรับการติดตั้งเครือข่าย การเชื่อมต่ออุปกรณ์ และวิธีวางระบบ
          ให้เครือข่ายสามารถทำงานได้อย่างมีประสิทธิภาพและปลอดภัย
        </p>

        <h2 className="text-xl font-semibold mt-6">หัวข้อสำคัญภายในบทนี้:</h2>

        <ul className="list-disc ml-6 mt-3 leading-7">
          <li>ความหมายของเครือข่ายคอมพิวเตอร์ (Computer Network)</li>
          <li>ประเภทของเครือข่าย เช่น LAN, WAN, MAN</li>
          <li>อุปกรณ์เครือข่าย เช่น Router, Switch, Access Point</li>
          <li>การออกแบบและวางโครงสร้างเครือข่ายเบื้องต้น</li>
          <li>การติดตั้งและเชื่อมต่ออุปกรณ์เครือข่าย</li>
          <li>การทดสอบและตรวจสอบการทำงานของเครือข่าย</li>
        </ul>

        <p className="mt-4 leading-7">
          ความเข้าใจพื้นฐานของเครือข่ายและขั้นตอนการติดตั้งจะช่วยให้ผู้ใช้สามารถสร้าง
          และจัดการระบบเครือข่ายได้อย่างถูกต้อง ลดปัญหาที่พบในการใช้งานจริง และเพิ่ม
          ความปลอดภัยในการเชื่อมต่อข้อมูลในองค์กรหรือที่พักอาศัย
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
