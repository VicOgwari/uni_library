import React from 'react';
import { useParams } from 'react-router-dom';
import DocumentCard from './DocumentCard'
import './DepartmentShelf.css';
import { useState } from 'react';

// Mapping school names to department list indices
const schoolToIndexMap = {
  "Agriculture & Enterprise Development": 0,
  "Applied Human Sciences": 1,
  "Business": 2,
  "Economics": 3,
  "Education": 4,
  "Engineering & Technology": 5,
  "Environmental Studies": 6,
  "Hospitality & Tourism": 7,
  "Humanities & Social Sciences": 8,
  "Law": 9,
  "Medicine": 10,
  "Public Health": 11,
  "Pure & Applied Sciences": 12,
  "Visual & Performing Art": 13,
  "Confucius Institute": 14,
  "Peace & Security Studies": 15,
  "Creative Arts, Film & Media Studies": 16,
  "Architecture": 17
};


const DepartmentShelf = () => {
  const { school } = useParams(); // Get school name from route
  console.log(school)
  
  const [departments] = useState([
    ["Agribusiness management & trade", "Agricultural resource management", "Agricultural science & technology"],
    ["Community resource management & extension", "Fashion design & marketing", "Food, nutrition & dietetics", "Recreation management & exercise science", "Physical and health education"],
    ["Management science", "Accounting & finance", "Business administration"],
    ["Applied economics", "Econometrics & statistics", "Economic theory"],
    ["Educational foundations", "Early childhood studies", "Educational communication & technology", "Education management, policy & curriculum studies", "Educational psychology", "Library & information science", "Special needs education"],
    ["Civil engineering", "Electrical & electronics engineering", "Mechanical engineering", "Energy technology", "Gas & petroleum engineering", "Computing & information technology"],
    ["Environmental education", "Environmental planning & development", "Environmental science", "Environmental studies & community development"],
    ["Hospitality management", "Tourism management"],
    ["English & linguistics", "Foreign Languages", "Literature", "Psychology", "Sociology", "Philosophy & religious studies", "History, archaeology & political studies", "Gender & development studies", "Geography", "Swahili & African languages", "Public policy & administration"],
    ["Private law", "Public law", "Criminal law", "Constitutional law", "Civil law", "Administrative law"],
    ["Human anatomy", "Medical physiology", "Medicine, therapeutics, dermatology & psychiatry", "Obstetrics & gynecology", "Paediatrics & child health", "Pathology", "Surgery & orthopaedics", "Nursing sciences", "Pharmacy & complementary(Alternative medicine)", "Medical laboratory science"],
    ["Health management & informatics", "Environmental & occupational health", "Community health", "Mental health"],
    ["Biochemistry & biotechnology", "Chemistry", "Physics", "Microbiology", "Mathematics", "Statistics & actuarial science", "Plant science(Botany)", "Zoology science"],
    ["Music & dance", "Fine art & design", "Theatre arts & film technology"],
    [],
    [],
    ["Film & theatre arts", "Communication & media studies"],
    ["Architecture & interior design", "Construction & real estate management", "Urban & environmental planning"],
    []
]);

    // API call to fetch books by school
  const fetchBooksBySchool = async (school) => {
    const response = await fetch(`/api/books?school=${school}`);
    return await response.json();
  };
  
  // Mapping of department to sample books
  const departmentBooks = {
    "Agribusiness management & trade": [
      { title: "Agricultural Economics", image: "https://via.placeholder.com/100x100.png?text=Agricultural+Economics" },
      { title: "Farm Management", image: "https://via.placeholder.com/100x100.png?text=Farm+Management" }
    ],
    "Civil engineering": [
      { title: "Structural Analysis", image: "https://via.placeholder.com/100x100.png?text=Structural+Analysis" },
      { title: "Hydrology", image: "https://via.placeholder.com/100x100.png?text=Hydrology" }
    ],
    // Add books for other departments...
  };

  const books = [
    {
      title: "Agricultural Economics",
      image: "https://via.placeholder.com/100x100.png?text=Agricultural+Economics",
      authorName: "John Doe",
      authorId: "user123",
      backgroundColor: "#f0e68c", // Example color
    },
    {
      title: "Farm Management",
      image: "https://via.placeholder.com/100x100.png?text=Farm+Management",
      authorName: "Jane Smith",
      authorId: "user456",
      backgroundColor: "#add8e6", // Example color
    },
    // Add more books...
  ];
  

  // Get the department list based on the school name
  const departmentList = departments[schoolToIndexMap[school]] || [];

  return (
    <div className="department-shelf">
      <h2>{school} Departments</h2>

      {
        departmentList.length > 0 ? (
          departmentList.map((departmentName, index) => (
            <div key={index} className='department-section'>
              <h3>{departmentName}</h3>
              <button>Add documents</button>
              <div className='documents-container'>
              {books.map((book, index) => (
                <DocumentCard 
                  key={index}
                  document={{
                    title: book.title,
                    image: book.image,
                    authorName: book.authorName,
                    authorId: book.authorId
                  }}
                  backgroundColor={book.backgroundColor} // Color chosen by publisher
                />
              ))}
              </div>
            </div>
          ))
        ) : (
          <p>No departments available for {school}.</p>
        )
      }
    </div>
  );
};

export default DepartmentShelf;
