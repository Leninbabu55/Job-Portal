import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import RegisterPage from './RegisterPage'
import LoginPage from './LoginPage'
import JobListPage from './JobListPage'
import ApplyJobPage from './ApplyJobPage'

import {BrowserRouter, Routes, Route} from "react-router-dom"

function App() {
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<RegisterPage/>}/>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/jobs' element={<JobListPage/>}/>
        <Route path="/apply/:jobId" element={<ApplyJobPage />} />
        </Routes>
    </BrowserRouter>
  )
}

export default App
