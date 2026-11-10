import  { useState, useEffect } from 'react';
import whblStore from '../zustand/WhBl';

export default function TypingText({name}) {
  const whbl = whblStore((state) => state.whbl);
  const fullText = name;
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // 전체 텍스트 길이가 현재 인덱스보다 클 때만 한 글자씩 추가
    if (currentIndex < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 100); // 100ms(0.1초) 간격으로 글자 출력

      return () => clearTimeout(timer); // 메모리 누수 방지를 위한 cleanup
    }
  }, [currentIndex, fullText]);
//위에 mt 주면 전체 밀림 발생
//두개 동시에 되는 간격 조정 불가 문제
//h-full 해도 가운데 정렬안되는문제
  return (
    <div className="flex  min-h-screen items-center justify-center "> 
      <div className="flex items-center font-mono ">
        {/* 출력되는 텍스트 */}
        <span className = {`text-[120px] font-semibold  ${whbl === 1 ? 'text-[#1e0d0d]' : 'text-[#D8D8D0]'}`}>
          {displayedText}
        </span>

        {/* 깜빡이는 커서 (Cursor) */}
        <span className={`z-30 ml-1 inline-block h-45 w-0.5 ${whbl === 1 ? 'bg-[#1e0d0d]' : 'bg-[#D8D8D0]'} animate-pulse md:h-40`} />
      </div>
    </div>
  );
}