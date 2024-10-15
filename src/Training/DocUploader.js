import React from 'react'
import { useState } from 'react'
import './DocUploader.css'

const DocUploader = () => {

    const [selectedFiles, setSelectedFiles] = useState([])
    const [fileDetails, setFileDetails] = useState([])
    const [currentIndex, setCurrentIndex] = useState(0)
    const [showModal, setShowModal] = useState(false)
    const [selectedSchool, setSelectedSchool] = useState('')
    const [selectedDepartment, setSelectedDepartment] = useState('')

    const fileIcons = {
        "application/pdf": "pfd-icon.png",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx-icon.png",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx-icon.png",
        "application/vnd.ms-powerpoint": "pptx-icon.png"
    }

    const schools = {
      Business: ["A", "B", "C"],
      Engieering: ["D", "E"],
      Medicine: [],
      Economics: [],
      Education: []
    }

    const handleDocChange = (e) => {
        const files = Array.from(e.target.files).filter(file => 
            Object.keys(fileIcons).includes(file.type)
      )

        if(files.length > 0){
            setSelectedFiles(files)
            setFileDetails(files.map(() => ({
                description: "",
                levels: [],
                isPastPaper: false,
                isCourseContent: false,
            })))
            setCurrentIndex(0)
            setShowModal(true)
        }else{
            alert("Only PDF and MS Office documents allowed.")
        }
    }

    const handleCloseModal = () => {
      setShowModal(false);
      setSelectedFiles([]);
      setFileDetails([]);
      setSelectedSchool('');
      setSelectedDepartment('');
    }

    const handleSubmit = async (e) => {
      e.preventDefault()
      if(selectedFiles === 0 || !selectedSchool){
        alert("Please select a school and a department")
      }

      const formData = new FormData()
      selectedFiles.forEach((file, index) => {
        formData.append("files", file)
        formData.append(`description_${index}`, fileDetails[index].description)
        formData.append(`levels_${index}`, fileDetails[index].levels)
        formData.append(`isPastPaper_${index}`, fileDetails[index].isPastPaper)
        formData.append(`isCourseContent_${index}`, fileDetails[index].isCourseContent)
      })
      formData.append('school', selectedSchool)

      try{
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        })

        if(response.ok){
          alert("Upload successful")
          setSelectedFiles([])
          setFileDetails([])
          setSelectedSchool('')
          setShowModal(false)
          
        }else{
          alert("Failed to upload.")
        }
      }catch(e){

      }
    }

    const handleSchoolChange = (e) => {
      setSelectedSchool(e.target.value)
    }

  return (
    <div>
      <button className='upload-button' onClick={() => document.getElementById('file-input').click()}> + 
      </button>

      <input
        id='file-input'
        type='file'
        accept='.pdf, .docx, .xlsx, .pptx'
        style={{display: 'none'}}
        multiple
        onChange={handleDocChange}
      />

      {showModal &&
        <div className = 'modal'>
          <div className = 'modal-content'>
            <button className = 'close-button' onClick = {handleCloseModal}> &times; </button>
            <h3> Describe the document </h3>
            <form onSubmit = {handleSubmit}>
              <div className = 'form-group'>
                <label htmlFor = 'school-select'> Select school </label>
                <select
                id = 'school-select'
                value = {selectedSchool}
                onChange = {handleSchoolChange}>
                  <option value = ''>
                    -select a school-
                  </option>

                  {
                    Object.keys(schools).map((school, index) => (
                      <option key = {index} value = {school}> {school} </option>
                    ))
                  }
                </select>
              </div>
            </form>
          </div>
        </div>
      }
    
    </div>

  )
}

export default DocUploader
