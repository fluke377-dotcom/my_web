'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const chapters = [
  { id: 0, title: 'Portfolio', href: '/portfolio' },
  { id: 1, title: '1. พื้นฐานและการติดตั้งเครือข่าย', href: '/chapter-1' },
  { id: 2, title: '2. การกำหนดเส้นทางและ IP', href: '/chapter-2' },
  { id: 3, title: '3. เครือข่ายไร้สาย', href: '/chapter-3' },
  { id: 4, title: '4. ระบบความปลอดภัย', href: '/chapter-4' },
  { id: 5, title: '5. ออกแบบ VPN', href: '/chapter-5' },
  { id: 6, title: '6. ประยุกต์ใช้ในองค์กร', href: '/chapter-6' },
  { id: 7, title: '7. บำรุงรักษาและแก้ไขปัญหา', href: '/chapter-7' },
  { id: 8, title: '8. คำนวนเลข 2 จำนวน', href: '/chapter-8' },
  { id: 9, title: '9. ตัดเกรด', href: '/chapter-9' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="p-5 bg-gradient-to-b from-blue-700 to-blue-900 border-r border-blue-950 h-screen w-72 fixed left-0 top-0 overflow-y-auto shadow-xl z-20">
      <div className="flex items-center justify-center h-16 border-b border-blue-800 mb-6">
        <h2 className="text-2xl font-extrabold text-white tracking-wide">
          <Link href="/" className="hover:text-blue-200 transition-colors duration-200">
            BSCCT604
          </Link>
        </h2>
      </div>

      <nav>
        <h3 className="text-sm font-semibold mb-4 uppercase text-blue-200 tracking-wider">
          สารบัญบทเรียน
        </h3>

        <ul>
          {chapters.map((chapter) => {
            const isActive = pathname === chapter.href;
            return (
              <li key={chapter.id} className="mb-2">
                <Link
                  href={chapter.href}
                  className={`
                    flex items-center p-3 rounded-lg transition-all duration-200 ease-in-out
                    ${isActive
                      ? 'bg-blue-600 text-white shadow-md transform scale-105'
                      : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                    }
                  `}
                >
                  <span className="font-medium text-base">{chapter.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-8 text-center text-blue-300 text-xs">
        &copy; {new Date().getFullYear()} Manatsawee Kid-arn
      </div>
    </aside>
  );
}
