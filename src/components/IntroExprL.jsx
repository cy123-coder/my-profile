
import { useInView } from 'react-intersection-observer';

export default function IntroExprL({name , text}){
    const { ref, inView } = useInView({
    threshold: 0.5, // 30% 보였을 때 감지
    
  });

    return(
        <>
         <div className="w-full h-screen  flex  ">


    <div className="w-1/2 h-full flex justify-center items-center ">
     < div className =" z-10  w-[80%] h-1/2 rounded-md bg-gray-400"></div>
     </div>

     <div  
     ref={ref}
     className={`w-1/2  z-10 h-full flex  flex-col transition-all duration-700 ease-in-out justify-center  items-center 
     ${
        inView ? 'opacity-100  -translate-x-[10px]' : 'opacity-0'}`}
      >
     <div>
     <h1 className=" text-5xl  justify-center pb-[30px] font-bold">{name}</h1>

     <p className=" w-full pb-[60px] text-xl">{text}</p>

     <button className=" bg-orange-900 text-amber-50 w-fit cursor-pointer border-0  rounded-md text-2xl p-1
      transition-all duration-300 ease-in-out hover:bg-amber-700 text-amber-100  "> 자세히</button>
      </div>
     </div>
     
    </div>
   
        </>
    )
}