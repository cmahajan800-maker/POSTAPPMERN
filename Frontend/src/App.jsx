import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import CreatePost from './pages/CreatePost'
import Feed from './pages/Feed'
import Update from './pages/Update'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Feed/>}></Route>
        <Route path="/create-post" element={<CreatePost />}></Route>
        <Route path="/update-post" element={<Update />}></Route>
      </Routes>
    </Router>
    </>
  )
}

export default App
