

import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import AuthLayout from './layouts/AuthLayout'

import Home from './pages/Home'
import Add from './pages/Add'
import About from './pages/About'
import Edit from './pages/Edit'
import Login from './pages/LogIn'
// import Signup from './pages/SignUp'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    // <Routes>
    //   {/* Protected or Main App Pages */}
    //   <Route element={<MainLayout />}>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/add" element={<Add />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/user/:userid" element={<Edit />} />
    //   </Route>

    //   {/* Auth Pages without Navbar */}
    //   <Route element={<AuthLayout />}>
    //     <Route path="/login" element={<Login />} />
    //     <Route path="/signup" element={<Signup />} />
    //   </Route>
    // </Routes>
    <Routes>
  {/* Auth Pages (No Navbar) */}
  <Route element={<AuthLayout />}>
    <Route path="/login" element={<Login />} />
    {/* <Route path="/signup" element={<Signup />} /> */}
  </Route>

  {/* Protected Pages */}
  <Route element={<ProtectedRoute />}>
    <Route element={<MainLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/add" element={<Add />} />
      <Route path="/about" element={<About />} />
      <Route path="/user/:userid" element={<Edit />} />
    </Route>
  </Route>
</Routes>
  )
}