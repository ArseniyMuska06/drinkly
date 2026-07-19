import Home from './components/Home'
import Onboarding from './components/Onboarding'
import { Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/configure" element={<Onboarding />} />
    </Routes>
  )
}

export default App