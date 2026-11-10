 import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter , Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import MyExPage from './pages/MyExPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<App/>}/>
      <Route path="/recent" element={<MyExPage/>}/>

      
    </Routes>
      
    </BrowserRouter>
  </StrictMode>,
)
