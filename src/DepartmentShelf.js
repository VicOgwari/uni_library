import React from 'react';
import { useParams } from 'react-router-dom';
import DocumentCard from './DocumentCard'
import './DepartmentShelf.css';
import { useState, useEffect } from 'react';
import VideoCard from './VideoCard';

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
  const [documentsByDepartment, setDocumentsByDepartment] = useState({});
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const groupedDocuments = await fetchBooksBySchool(school);
      setDocumentsByDepartment(groupedDocuments);
      setLoading(false);
    };

    fetchData();
  }, [school]);

  // API call to fetch books by school
  const fetchBooksBySchool = async (school) => {
    try {
      const response = await fetch(`http://localhost:3500/api/documents?school=${school}`);
      if (!response.ok) {
        throw new Error("Failed to fetch documents");
      }
      const documents = await response.json();
      
      // Group documents by department
      const documentsByDepartment = documents.reduce((acc, doc) => {
        const department = doc.department || "Others";
        if (!acc[department]) {
          acc[department] = [];
        }
        acc[department].push(doc);
        return acc;
      }, {});
  
      return documentsByDepartment;
    } catch (error) {
      console.error("Error fetching documents:", error);
      return {};
    }
  };
    

  const books = [
    {
      title: "Agricultural Economics",
      image: "https://via.placeholder.com/100x100.png?text=Agricultural+Economics",
      authorName: "John Doe",
      publisher: "user123",
      backgroundColor: "#f0e68c", // Example color
      type: "book"
    },
    {
      title: "Farm Management",
      image: "https://via.placeholder.com/100x100.png?text=Farm+Management",
      authorName: "Jane Smith",
      publisher: "user456",
      backgroundColor: "#add8e6", // Example color
      type: "book"
    },
    // Add more books...
  ];

  const videos = [
    { title: "Intro to Agribusiness", thumbnail: "https://via.placeholder.com/100x100.png?text=Agribusiness+Video", authorName: "Dr. Green", type: "video" },
    { title: "Civil Engineering Basics", thumbnail: "https://via.placeholder.com/100x100.png?text=Civil+Eng+Video", authorName: "Eng. Brown", type: "video"}
  ]

  const combinedList = [...books, ...videos];

// Step 2: Shuffle the combined list (Fisher-Yates algorithm)
const shuffleArray = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]]; // Swap elements
  }
  return array;
};

const shuffledList = shuffleArray(combinedList);
const renderItems = (items) => {
  return items.map((item, index) => (
    <DocumentCard
      key={index}
      document={{
        title: item.title,
        image: item.image || `https://via.placeholder.com/100x100.png?text=${item.title}`,
        publisher: item.publisher,
        publisherId: item.publisherId,
        docId: item._id,
      }}
      backgroundColor={item.backgroundColor || "#fff"}
    />
  ));
};

  

  // Get the department list based on the school name
  const departmentList = departments[schoolToIndexMap[school]] || [];

  return (
    <div className="department-shelf">
      <h2>{school} Departments</h2>

      {loading ? (
        <p>Loading departments...</p>
      ) : (
        departmentList.length > 0 ? (
          departmentList.map((departmentName, index) => (
            <div key={index} className="department-section">
              <h3>{departmentName}</h3>
              <button>Add documents</button>
              <div className="documents-container">
                {documentsByDepartment[departmentName] && documentsByDepartment[departmentName].length > 0 ? (
                  renderItems(documentsByDepartment[departmentName])
                ) : (
                  <p>No documents available</p>
                )}
              </div>
            </div>
          ))
        ) : (<p>No departments available for {school}.</p>)     
      )
    }
    </div>
  );
};



export default DepartmentShelf;
