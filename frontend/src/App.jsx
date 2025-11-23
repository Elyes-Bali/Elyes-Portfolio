import { useState } from 'react'
import Portfolio from './components/Portfolio'
import { Route, Routes } from 'react-router-dom'


function App() {


  return (
    <div>
     <Routes>
       <Route
          path="/"
          element={
   
              <Portfolio />

          }
        />
     </Routes>
       
    </div>
  )
}

export default App
