"use client";
import { useState } from "react";
import Link from "next/link";

export default function Chapter8() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const calculate = (operator) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setResult("กรุณากรอกตัวเลขให้ครบ");
      return;
    }

    let r = 0;

    switch (operator) {
      case "+":
        r = a + b;
        break;
      case "-":
        r = a - b;
        break;
      case "*":
        r = a * b;
        break;
      case "/":
        r = b !== 0 ? a / b : "หารด้วยศูนย์ไม่ได้";
        break;
      default:
        r = "ไม่พบคำสั่งคำนวณ";
    }

    setResult(r);
  };

  return (
    <div className="w-full h-screen flex flex-col items-center justify-start p-10 bg-gray-100">

      {/* ปุ่มกลับหน้าหลัก */}
      <Link 
        href="/" 
        className="self-start mb-5 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-900"
      >
        ⬅ กลับหน้าหลัก
      </Link>

      <h1 className="text-3xl font-bold mb-6">บทที่ 8 : คำนวนเลข 2 จำนวน</h1>

      <div className="bg-white shadow-lg p-8 rounded-2xl w-full max-w-2xl">
        
        <div className="mb-4">
          <label className="font-semibold">ตัวเลขที่ 1</label>
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            className="w-full p-3 border rounded-lg mt-1"
          />
        </div>

        <div className="mb-4">
          <label className="font-semibold">ตัวเลขที่ 2</label>
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            className="w-full p-3 border rounded-lg mt-1"
          />
        </div>

        <div className="flex gap-3 my-5 justify-center">
          <button
            onClick={() => calculate("+")}
            className="bg-blue-500 text-white px-5 py-2 rounded-lg"
          >
            บวก
          </button>
          <button
            onClick={() => calculate("-")}
            className="bg-green-500 text-white px-5 py-2 rounded-lg"
          >
            ลบ
          </button>
          <button
            onClick={() => calculate("*")}
            className="bg-yellow-500 text-white px-5 py-2 rounded-lg"
          >
            คูณ
          </button>
          <button
            onClick={() => calculate("/")}
            className="bg-red-500 text-white px-5 py-2 rounded-lg"
          >
            หาร
          </button>
        </div>

        <div className="mt-4 text-2xl font-bold text-center">
          ผลลัพธ์ : {result !== null ? result : "-"}
        </div>
      </div>
    </div>
  );
}
