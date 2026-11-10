import { useEffect, useState, useRef } from 'react';


export function Flower (){
    const containerRef = useRef(null);
     const [scrollProgress, setScrollProgress] = useState(0);

     useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      // 요소의 현재 위치 및 높이 계산
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // 계산 공식: 요소를 스크롤할 때 0% ~ 100% 진행도 산출
      // 요소의 상단이 화면 밑에 보이기 시작할 때 = 0 (0%)
      // 스크롤을 끝까지 내려 요소 하단까지 도착할 때 = 1 (100%)
      const start = windowHeight; 
      const totalDistance = windowHeight + rect.height;
      const currentPosition = windowHeight - rect.top;

      const progress = currentPosition / totalDistance;

      // 진행률을 0과 1 사이로 범위 제한 (Clamping)
      const clampedProgress = Math.min(Math.max(progress, 0), 1);

      setScrollProgress(clampedProgress);
    };

    // 스크롤 이벤트 등록
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // 초기 화면 진입 시 즉시 계산

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 전체 선의 길이
  const pathLength = 2000; 
  // 스크롤 진행도(0 ~ 1)에 따른 Offset 실시간 계산
  const currentOffset = pathLength * (1 - scrollProgress);

    return(
        <>
    <div ref={containerRef} className=" absolute top-0 w-full min-h-[1000px] flex justify-center">
   <svg  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 1200" className="  z-5 w-full h-auto">
  <defs>
    
    <filter id="stitch-shadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="#2b261f" floodOpacity="0.25"/>
    </filter>
  </defs>

  <g filter="url(#stitch-shadow)">
   
    <path 
  
  id="main-stem" 
  d="M 200,0 C 60,250 400,300 200,550 C 30,800 400,900 500,900" 
  fill="none" 
  stroke="#2D5A27" 
  strokeWidth="7" 
  strokeLinecap="round"
  strokeLinejoin="round"

  className="transition-all ease-out duration-2500"
  
  style={{
            strokeDasharray: pathLength,
            strokeDashoffset: currentOffset,
          }}
  
/>

   
    <g id="node-1" className="stem-node">

      <path 
        id="leaf-1" 
        className="leaf opacity-100 transition-all duration-500 origin-bottom-left "
       
        d="M 180,200 C 200,100 200,150 280,130 M 180,200 C 200,200 200,250 280,130  Z" 
        fill="#3B7A32" 
        
       
      />
     
     
     
    
      <g id="flower-1" className="flower opacity-100 transition-all duration-500 scale-100 origin-center">
          <circle cx="200" cy="187" r="10" fill="#E88874" />
          <circle cx="209" cy="184" r="10" fill="#E88874" />
         <circle cx="190" cy="182" r="10" fill="#E88874" />
        <circle cx="188" cy="172" r="10" fill="#E88874" />
        <circle cx="207" cy="172" r="10" fill="#E88874" />
        <circle cx="200" cy="165" r="10" fill="#E88874" />
        <circle cx="200" cy="175" r="6" fill="#F4C430" />
      </g>
    </g>

   
    <g id="node-2" className="stem-node">

      <path 
        id="leaf-2" 
        className="leaf opacity-100 transition-all duration-500 origin-bottom-left "
         
        d="M 235,500 C  200,490 200,400 100,480 M 235,500 C 200,550 200,500  100,480  Z" 
        fill="#3B7A32" 
        
       />
     
  
      <g id="flower-2" className="flower opacity-100 transition-all duration-500 scale-100 origin-center">
          <circle cx="140" cy="687" r="10" fill="#E88874" />
          <circle cx="149" cy="684" r="10" fill="#E88874" />
         <circle cx="130" cy="682" r="10" fill="#E88874" />
        <circle cx="128" cy="672" r="10" fill="#E88874" />
        <circle cx="147" cy="672" r="10" fill="#E88874" />
        <circle cx="140" cy="665" r="10" fill="#E88874" />
        <circle cx="140" cy="675" r="6" fill="#F4C430" />
      </g>
    </g>

   
    <g id="node-3" className="stem-node">
     
      <path 
        id="leaf-3" 
        className="leaf opacity-100 transition-all duration-500 origin-bottom-left "
       
        d="M 160,700 C 200,700 200,650 280,650 M 160,700 C 200,700 200,750 280,650  Z" 
        fill="#3B7A32" 
        
       
      />
     
    
    </g>
  </g>
</svg>
</div>

        </>
    )
}