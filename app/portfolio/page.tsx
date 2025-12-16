export default function Portfolio() {
  return (
    <div className="p-0 w-full">
      <div className="max-w-full mx-auto">

        {/* HERO SECTION */}
        <div className="relative h-screen w-full">

          {/* Background Image */}
          <img
            src="37.jpg"
            alt="background/public"
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>

          {/* Profile + Name */}
          <div className="absolute inset-0 flex items-center px-10">
            <div className="flex items-center space-x-6">

              {/* Profile Image */}
              <img
                src="F2.jpg"
                alt="profile"
                className="w-36 h-36 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg object-cover"
              />

              {/* Text */}
              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg">
                  Manatsawee Kid-arn
                </h1>
                <p className="text-gray-200 mt-2 text-lg md:text-xl">
                  Network System Developer & Student
                </p>
                <p className="text-blue-300 font-medium mt-1 text-md">
                  BSCCT604 Class / Network Engineering
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-5xl mx-auto p-8">

          {/* ABOUT */}
          <div className="bg-blue-50 border border-blue-200 p-6 rounded-2xl mb-8 shadow-sm">
            <h2 className="text-2xl font-bold text-blue-900 mb-3">เกี่ยวกับฉัน</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              สวัสดีครับ ผมมนัสวี คิดอ่าน เป็นผู้ศึกษาและพัฒนาระบบเครือข่ายคอมพิวเตอร์ 
              มีความสนใจเกี่ยวกับการจัดการระบบเครือข่าย การวางระบบความปลอดภัย 
              และการพัฒนาเว็บไซต์ด้วยเทคโนโลยีสมัยใหม่ เช่น Next.js และ PHP  
            </p>
          </div>

          {/* SKILLS */}
          <div className="bg-white border border-gray-200 p-6 rounded-2xl mb-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">ทักษะ</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium text-center">Networking</span>
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium text-center">Cisco</span>
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium text-center">Linux</span>
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium text-center">PHP + MySQL</span>
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium text-center">Next.js</span>
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium text-center">TailwindCSS</span>
            </div>
          </div>

          {/* PROJECTS */}
          <div className="bg-white border border-gray-200 p-6 rounded-2xl mb-8 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">ผลงาน</h2>

            <div className="grid md:grid-cols-2 gap-6">

              {/* Project 1 */}
              <div className="p-4 bg-gray-50 border rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-800">ระบบประกวดออนไลน์</h3>
                <p className="text-gray-600 mt-2">
                  ระบบผู้ใช้หลายบทบาท Admin / User / Committee รองรับการจัดประกวดออนไลน์.
                </p>
              </div>

              {/* Project 2 */}
              <div className="p-4 bg-gray-50 border rounded-xl shadow hover:shadow-lg transition">
                <h3 className="text-xl font-semibold text-blue-800">ระบบจัดเก็บคะแนน</h3>
                <p className="text-gray-600 mt-2">
                  เว็บแอปสำหรับกรอกคะแนน คำนวณผล และสรุปคะแนนการสอบหรือการแข่งขัน.
                </p>
              </div>

            </div>
          </div>

          {/* CONTACT */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 rounded-2xl shadow-lg text-white">
            <h2 className="text-2xl font-bold mb-4">ติดต่อฉัน</h2>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/elu.elu.780290"
                className="px-5 py-2 bg-white text-blue-700 font-semibold rounded-lg shadow hover:scale-105 transition"
              >
                Facebook
              </a>
              <a
                href="#"
                className="px-5 py-2 bg-white text-blue-700 font-semibold rounded-lg shadow hover:scale-105 transition"
              >
                GitHub
              </a>
              <a
                href="myplaypianof23m@email.com"
                className="px-5 py-2 bg-white text-blue-700 font-semibold rounded-lg shadow hover:scale-105 transition"
              >
                Email
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
