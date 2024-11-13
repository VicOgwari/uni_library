import Header from "./Header"
import Footer from "./Footer"
import Content from "./Content"
import { useState, useEffect } from 'react'
import DocumentItem from "./DocumentItem"
import SelectableBox from "./SelectableBox"
import NavBar from "./NavBar"
import DepartmentShelf from "./DepartmentShelf"
import DocumentUpload from "./DocumentUpload"
import DocUploader from "./Training/DocUploader"
import { Routes, Route } from "react-router-dom"
import Studio from "./Pages/Studio"
import BlogEditor from "./Pages/BlogEditor"
import DocumentView from "./Pages/DocumentView"
import SignIn from "./Pages/SignIn"
import Home from "./Home"
import DocumentViewer from "./Pages/DocumentViewer"
import Library from "./Pages/Library"
import ProfilePage from "./Pages/ProfilePage"
import BlogCanvas from "./Pages/BlogCanvas"
import LectureRecording from "./Pages/LectureRecording"
import Publisher from "./Pages/Publisher"
import TwitterLogin from "./Pages/TwitterLogin"
import RetrieveDocuments from "./Pages/RetrieveDocuments"
import SignUp from "./Auth/SignUp"
import SignIn1 from "./Auth/SignIn"
import DocSorting from "./Pages/DocSorting"
import axios from "axios"
import { jwtDecode } from "jwt-decode"
import VideoUploadModal from "./VideoUploadModal"
import EditProfilePage from "./Pages/EditProfilePage"
import BlogPostView from "./Pages/BlogPostView"
// const jwt = require('jsonwebtoken');
// require('dotenv').config()


function App() {

  let userId;
  const token = localStorage.getItem('token');
   
  if (token) {
    const decoded = jwtDecode(token);
    userId = decoded.userId;
  }


  return (
    <div className='App'>
      <Header/>
      {/* <LectureRecording/> */}
      <Routes>
          <Route exact path="/" element={<Home/>} />
          <Route path="/library" element={<Library/>} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/publisher" element={<Publisher/>} />
          <Route path="/blogEditor/:blogId?" element={<BlogEditor userId={userId} />} />
          <Route path="/blogPost/:blogId" element={<BlogPostView/>} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/editProfile" element={<EditProfilePage/>} />
          <Route path="/departmentShelf/:school" element={<DepartmentShelf />} />
          <Route path="/lecture/:title" element = {<LectureRecording/>} />
          <Route path="/document/:id" element = {<DocumentViewer/>} />
          <Route path="/profile/:userId" element={<ProfilePage/>} />
      </Routes>     

     <Footer/>
    </div>
  );
}

export default App;
