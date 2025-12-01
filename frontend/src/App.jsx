import React from 'react'
import Login from './App/Auth/Login'
import Register from './App/Auth/Register'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './App/pages/home/Home';
import Blogcard from './App/pages/categories/others/Blogcard';
import Travel from './App/pages/categories/Travel';
import Lifestyle from './App/pages/categories/Lifestle';
import Education from './App/pages/categories/Education';
import Food from './App/pages/categories/Food';
import Fitness from './App/pages/categories/Fitness';
import AllCategories from './App/pages/categories/Allcategories';
import Contact from './App/pages/contact/Contact';
import PrivacyPolicy from './App/pages/privacy-policy/PrivacyPolicy';
import Profile from './App/pages/categories/user/Profile';
import EditProfile from './App/pages/categories/user/EditProfile';
import CreateBlog from './App/pages/categories/user/CreateBlog';
import UserBlogs from './App/pages/categories/user/UserBlogs';
import EditBlog from './App/pages/categories/user/EditBlog';
import FullBlog from './App/pages/categories/others/FullBlog';
import UserFullBlog from './App/pages/categories/user/UserFullBlog';
import AdminLogin from './Admin/auth/AdminLogin';


function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/editprofile' element={<EditProfile />} />
        <Route path='/createblog' element={<CreateBlog />} />
        <Route path='/allcategories' element={<AllCategories />} />
        <Route path='/travel' element={<Travel />} />
        <Route path='/lifestyle' element={<Lifestyle />} />
        <Route path='/food' element={<Food />} />
        <Route path='/education' element={<Education />} />
        <Route path='/fitness' element={<Fitness />} />
        <Route path='/blogcard' element={<Blogcard />} />
        <Route path='/userblogs' element={<UserBlogs />} />
        <Route path='/userfullblog/:id' element={<UserFullBlog />} />
        <Route path="/fullblog/:id" element={<FullBlog />} />
        <Route path="/editblog/:id" element={<EditBlog />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/privacy' element={<PrivacyPolicy />} />
        <Route path="/login" element={< Login />} />
        <Route path="/register" element={< Register />} />




      {/* Admin Routes */}
        <Route path="/adminlogin" element={< AdminLogin />} />


      </Routes>

    </BrowserRouter>
  )
}

export default App
