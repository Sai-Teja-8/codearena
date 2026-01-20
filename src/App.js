import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Coding from './pages/Coding';
import Mcqs from './pages/Mcqs';
// import ProtectedRoute from './components/ProtectedRoute';  // uncomment if you want to protect later

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/coding" element={<Coding />} />           {/* public */}
      <Route path="/mcqs" element={<Mcqs />} />               {/* public */}
      {/* 
        If you want to protect later:
        <Route path="/coding" element={<ProtectedRoute><Coding /></ProtectedRoute>} />
      */}
    </Routes>
  );
}

export default App;