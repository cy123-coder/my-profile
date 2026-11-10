
import Header from "../components/Header";
import IntroExprR from "../components/IntroExprR";
import IntroExprL from "../components/IntroExprL";
import { Flower } from "../components/Flower";
function MyExPage() {
 return(
    <>

    <Header></Header>
    <div className=" w-full h-20 ">

    </div>
    <IntroExprL name="누에 고치 협업" text="첫번째 프로젝트,할아버지가 봐주는 나만의 사주 ~홍연과 청연~" />
   

    <IntroExprR name ="아이디어톤" text="두번째 프로젝트, 세이쁘띠 인공지능과 분석으로 지키는 우리 아이 안전한 집"/>
    


   <IntroExprL  name= "미니 해커톤" text = "세번째 프로젝트, 스텝스! 너 내 동료가 돼라~ 공모전 우승을 향해서"/>

   <IntroExprR name = "중앙 해커톤"  text = "네번째 프로젝트, WEll DONE 교대 근무자들의 하루를 함께 치유해나갈 인공지능"/>


   <Flower/>

    </>

 )

}


export default MyExPage;