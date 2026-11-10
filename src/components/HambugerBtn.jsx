import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useWhBlStore from '../zustand/WhBl';
export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const whbl = useWhBlStore((state) => state.whbl);
  const isLight = whbl === 1;
  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-35">
      <button
        onClick={toggleMenu}
        className={`pointer-events-auto fixed top-5 left-5 z-50 flex h-10 w-10 flex-col items-center justify-center rounded-lg shadow-md focus:outline-none ${
          isLight ? 'bg-[#D8D8D0]' : 'bg-[#1e0d0d]'
        }`}
        aria-label="메뉴 열기/닫기"
        aria-expanded={isOpen}
      >
        <span
          className={`block h-0.5 w-6 rounded transition-all duration-300 ease-in-out ${
            isLight ? 'bg-[#1e0d0d]' : 'bg-[#D8D8D0]'
          } ${
            isOpen ? 'rotate-45 translate-y-[2px]' : '-translate-y-1'
          }`}
        />
        <span
          className={`block h-0.5 w-6 rounded transition-all duration-300 ease-in-out ${
            isLight ? 'bg-[#1e0d0d]' : 'bg-[#D8D8D0]'
          } ${
            isOpen ? 'opacity-0 scale-0' : 'opacity-100'
          }`}
        />
        <span
          className={`block h-0.5 w-6 rounded transition-all duration-300 ease-in-out ${
            isLight ? 'bg-[#1e0d0d]' : 'bg-[#D8D8D0]'
          } ${
            isOpen ? '-rotate-45 -translate-y-[2px]' : 'translate-y-1'
          }`}
        />
      </button>

      <div
        onClick={toggleMenu}
        className={`fixed inset-0 z-30 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <div
        className={`pointer-events-auto fixed top-0 left-0 z-40 h-full w-72 px-6 pt-20 shadow-2xl transition-transform duration-300 ease-in-out ${
          isLight ? 'bg-[#D8D8D0] text-[#1e0d0d]' : 'bg-[#1e0d0d] text-[#D8D8D0]'
        } ${
          isOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none'
        }`}
      >
        <h2 className="mb-6 border-b pb-2 text-xl font-bold">
          메뉴 목록
        </h2>

        <nav>
          <ul className="space-y-4 font-medium">
            <li>
              <button
                onClick={() => navigate('/')}
                className="block rounded-lg px-3 py-2 transition-colors hover:bg-black/10"
              >
                🏠 홈
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate('/profile')}
                className="block rounded-lg px-3 py-2 transition-colors hover:bg-black/10"
              >
                ℹ️ 프로필
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate('/recent')}
                className="block rounded-lg px-3 py-2 transition-colors hover:bg-black/10"
              >
                 💟 작업했던 페이지
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate('/tools')}
                className="block rounded-lg px-3 py-2 transition-colors hover:bg-black/10"
              >
                🛠️ 사용했던 도구
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}