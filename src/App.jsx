import './App.css'
import Header from './components/Header'
import TypingText from './components/TypeEffecdt'
import useWhBlStore from './zustand/WhBl'

function App() {
  const whbl = useWhBlStore((state) => state.whbl);

  return (
    <>
    <div style={{ backgroundColor: whbl === 1 ? '#D8D8D0' : '#1e0d0d' }} className="w-full h-screen">
      <Header />
      <TypingText name= "WELCOME TO MY PAGE"/>
    </div>
    </>
  )
}

export default App
