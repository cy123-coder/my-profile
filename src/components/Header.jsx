import HamburgerBtn from './HambugerBtn'
import useWhBlStore from '../zustand/WhBl'

const Header = () => {
  const whbl = useWhBlStore((state) => state.whbl)
  const setWhBl = useWhBlStore((state) => state.setWhBl)

  return (
    <div
      className={`z-35 fixed flex justify-between items-center w-full h-20 p-4 ${
        whbl === 1 ? 'bg-lime-900 text-olive-300' : 'bg-olive-300 text-lime-900'
      }`}
    >
      <HamburgerBtn />
      <button className=" z-100 h-[30px] w-[30px] bg-amber-950 rounded-full ml-auto" onClick={setWhBl}>
        🌙
      </button>
    </div>
  )
}

 export default Header


 