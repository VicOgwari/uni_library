import Header from "./Header"
import Footer from "./Footer"
import Content from "./Content"
import { useState } from 'react'
import DocumentItem from "./DocumentItem"
import SelectableBox from "./SelectableBox"
import NavBar from "./NavBar"
import DepartmentShelf from "./DepartmentShelf"
import DocumentUpload from "./DocumentUpload"
import DocUploader from "./Training/DocUploader"
import { Routes, Route } from "react-router-dom"
import Studio from "./Pages/Studio"
import SignIn from "./Pages/SignIn"
import Home from "./Home"
import DocumentViewer from "./Pages/DocumentViewer"
import Library from "./Pages/Library"
import ProfilePage from "./Pages/ProfilePage"
import BlogCanvas from "./Pages/BlogCanvas"
import LectureRecording from "./LectureRecording"
import Publisher from "./Pages/Publisher"
import TwitterLogin from "./Pages/TwitterLogin"
import RetrieveDocuments from "./Pages/RetrieveDocuments"
import SignUp from "./Auth/SignUp"
import SignIn1 from "./Auth/SignIn"
import DocSorting from "./Pages/DocSorting"


function App() {

  const [name, setName] = useState("Yorrez")

  const handleNameChange = () => {
    const names = ["Victor", "Michelle", "Abigael", "Evans"]
    const rand = Math.floor(Math.random() * 4)
    setName(names[rand])
  }

  const handleClick1 = () => {
    console.log("Button was clicked!")
  }

  const handleClick2 = (name) => {
    console.log(`${name} was clicked!`)
  } 

  const handleClick3 = (e) => {
    console.log(e.target.innerText)
  }

  const document = {
    title: "Special topics in Biochemistry",
    year: "2012",
    type: "PPTX",
    poster: "http://..."
  }
  const document1 = {
    title: "Circuit Theory",
    year: "2009",
    type: "PDF",
    poster: "http://..."
  }
  const document2 = {
    title: "Project Management",
    year: "2002",
    type: "WORD",
    poster: "http://..."
  }

  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', // Responsive grid
    gap: '20px', // Space between grid items
    justifyContent: 'center',
    padding: '20px',
  };

  const departments = [
    {
      name: "Electrical & Electronics Engineering",
      documents: [
        { title: "Document 1", image: "/path/to/image1.jpg" },
        { title: "Document 2", image: "/path/to/image2.jpg" },
        // Add more documents here
      ],
    },
    {
      name: "Civil Engineering",
      documents: [
        { title: "Document A", image: "/path/to/imageA.jpg" },
        { title: "Document B", image: "/path/to/imageB.jpg" },
      ],
    },
    // Add more departments here
  ];


  return (
    <div className='App'>
      <Header/>
      {/* <LectureRecording/> */}
      <Routes>
          <Route exact path="/" element={<Home />} />
          <Route path="/library" element={<Library/>} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/publisher" element={<Publisher />} />
          <Route path="/departmentShelf/:school" element={<DepartmentShelf />} />
          <Route path="/lecture/:title" element = {<LectureRecording/>} />
          <Route path="/document/:docId" element = {<DocumentViewer/>} />
          <Route path="/profile/:userId" element={<ProfilePage currentUser={"currentUser"} />} />

      </Routes>

     {/* <DocUploader/> */}
     {/* <DocumentUpload/> */}

     {/* <div className="department-shelves">
      {
        departments.map((dept, index) => (
          <DepartmentShelf key={index} departmentName={dept.name} documents={dept.documents}/>
        ))
      }
     </div> */}

     {/* <div style={containerStyle}>
      
      <SelectableBox label1="Engineering" 
        imageSrc="https://via.placeholder.com/250x250.png?text=Engineering" 
      />
      <SelectableBox label1="Business"
        imageSrc="https://via.placeholder.com/250x250.png?text=Business" 
      />
      <SelectableBox label1="Economics"
        imageSrc="https://via.placeholder.com/250x250.png?text=Economics" 
      />
      <SelectableBox label1="Pure & Applied Sciences"
        imageSrc="https://via.placeholder.com/250x250.png?text=Sciences" 
      />
      <SelectableBox label1="Hospitality & Tourism"
        imageSrc="https://via.placeholder.com/250x250.png?text=Hospitality" 
      />
      <SelectableBox label1="Education"
        imageSrc="https://via.placeholder.com/250x250.png?text=Education" 
      />
      <SelectableBox label1="Humanities & Social Sciences"
        imageSrc="https://via.placeholder.com/250x250.png?text=Humanities" 
      />
    
     </div>
       */}
     

     <Footer/>
    </div>
  );
}

export default App;
