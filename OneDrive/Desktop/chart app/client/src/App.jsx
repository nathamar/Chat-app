/*import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage';
import LoginPage from './pages/Loginpage.jsx';
import ProfilePage from './pages/ProfilePage.jsx'


const App = () => {
  return (
    <div className="bg-[url('./src/assets/bgImage.svg')] bg-contain">
      <Routes>
        <Route path='/' element={<HomePage />}/>
        <Route path='/login' element={<LoginPage />}/>
        <Route path='/profile' element={<ProfilePage />}/>
      </Routes>
    </div>
  )
}

export default App */

import React, { useContext } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/loginpage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import{Toaster} from "react-hot-toast";
import { AuthContext } from '../context/AuthContext';

const App = () => {
  const{authUser}=useContext(AuthContext);
  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/src/assets/bgImage.svg')" }}
    >
      <Toaster/>
      <Routes>
        <Route path='/' element={authUser?<HomePage />:<Navigate to ="/login"/>} />
        {/* <Route path='/' element={<HomePage />} /> */}
        <Route path='/login' element={!authUser?<LoginPage />:<Navigate to="/"/>} />
        <Route path='/profile' element={authUser?<ProfilePage />:<Navigate to="/login"/>} />
      </Routes>
    </div>
  );
};

export default App;

