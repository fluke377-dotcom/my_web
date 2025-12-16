"use client";
import { useState } from "react";
import Link from "next/link";

export default function Chapter9() {
  const [score, setScore] = useState("");
  const [grade, setGrade] = useState("-");

  const calculateGrade = () => {
    const s = parseFloat(score);

    if (isNaN(s)) {
      setGrade("กรุณากรอกคะแนน");
      return;
    }

    if (s > 100 || s < 0) {
      setGrade("คะแนนต้องอยู่ระหว่าง 0 - 100");
      return;
    }

    let g = "";

    if (s >= 80) g = "A";
    else if (s >= 70) g = "B";
    else if (s >= 60) g = "C";
    else if (s >= 50) g = "D";
    else g = "F";

    setGrade(g);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-5 bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-4 text-center">บทที่ 9 : ตัดเกรด</h1>

        <div className="mb-4">
          <label className="font-semibold">กรอกคะแนน</label>
          <input
            type="number"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            className="w-full p-2 border rounded-md mt-1"
            placeholder="0 - 100"
          />
        </div>

        <button
          onClick={calculateGrade}
          className="w-full bg-blue-500 text-white p-2 rounded-md mt-2"
        >
          ตัดเกรด
        </button>

        <div className="mt-5 text-xl font-bold text-center">
          เกรดที่ได้ : {grade}
        </div>

        {/* ปุ่มกลับหน้าหลัก */}
        <Link
          href="/"
          className="block text-center bg-gray-700 text-white p-2 rounded-md mt-6"
        >
          กลับหน้าหลัก
        </Link>
      </div>
    </div>
  );
}
