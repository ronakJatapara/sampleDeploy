import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { Route, Routes } from 'react-router-dom'
import Form from './Component/Form'
import Show from './Component/Show'
import Edit from './Component/Edit'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <Routes>
        <Route path='/' element={<Form></Form>}></Route>
        <Route path='/show' element={<Show></Show>}></Route>
        <Route path='/edit/:id' element={<Edit></Edit>}></Route>


   </Routes>
   </>
  )
}

export default App
