"use client";

import Link from "next/link";

export default function Chapter3() {
  return (
    <div className="min-h-screen w-full bg-gray-100 p-5">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">

        {/* หัวข้อ */}
        <h1 className="text-3xl font-bold mb-4">บทที่ 3 : เครือข่ายไร้สาย</h1>

        {/* เนื้อหา */}
        <p className="mb-4 leading-7">
          บทนี้จะกล่าวถึงเทคโนโลยีเครือข่ายไร้สาย (Wireless Network) 
          ซึ่งเป็นรูปแบบการเชื่อมต่อที่ได้รับความนิยมอย่างมากในปัจจุบัน 
          ทั้งในบ้าน สถานศึกษา และองค์กรต่าง ๆ 
          รวมถึงหลักการทำงานและอุปกรณ์ที่เกี่ยวข้องในการสื่อสารแบบไร้สาย
        </p>

        <h2 className="text-xl font-semibold mt-6">หัวข้อสำคัญภายในบทนี้:</h2>

        <ul className="list-disc ml-6 mt-3 leading-7">
          <li>ความหมายของเครือข่ายไร้สาย</li>
          <li>มาตรฐานของ Wi-Fi (เช่น 802.11a/b/g/n/ac/ax)</li>
          <li>อุปกรณ์เครือข่ายไร้สาย เช่น Access Point, Router</li>
          <li>ความถี่และช่องสัญญาณ (2.4GHz และ 5GHz)</li>
          <li>ข้อดีและข้อจำกัดของเครือข่ายไร้สาย</li>
          <li>การรักษาความปลอดภัยในเครือข่ายไร้สาย (WPA/WPA2/WPA3)</li>
        </ul>

        <p className="mt-4 leading-7">
          เครือข่ายไร้สายช่วยให้การสื่อสารเป็นไปอย่างสะดวก รวดเร็ว 
          และสามารถเชื่อมต่ออุปกรณ์ได้หลายประเภทโดยไม่ต้องใช้สายสัญญาณ 
          ทำให้ได้รับความนิยมอย่างต่อเนื่องในการใช้งานทั่วไปและระดับองค์กร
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
