import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Outlet } from 'react-router'
import NavLinks from './components/NavLinks'

function App() {
  const [count, setCount] = useState(0)

  return (
<div>
  <NavLinks></NavLinks>
  <main className='p-6'>
  <Outlet></Outlet>
  </main>
</div>
  )
}

export default App
