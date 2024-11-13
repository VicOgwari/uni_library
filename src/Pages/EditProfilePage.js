import React, { useState } from 'react';
import './EditProfilePage.css';
import { useNavigate } from 'react-router-dom'; // Import for routing

const EditProfilePage = () => {
  // State to manage form inputs
  const [name, setName] = useState("Your Full Name"); // Updated default
  const [phone, setPhone] = useState("+123456789"); 
  const [bio, setBio] = useState("Write a short bio about yourself."); // Updated default
  const [location, setLocation] = useState("City, Country"); // Updated default
  const [school, setSchool] = useState("");
  const [department, setDepartment] = useState("");
  const [university, setUniversity] = useState("");
  const [picture, setPicture] = useState(null);
  const [preview, setPreview] = useState(null);

  const navigate = useNavigate(); // For routing

  const handleSave = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("phone", phone);
    formData.append("bio", bio);
    formData.append("location", location);
    formData.append("school", school);
    formData.append("department", department);
    formData.append("university", university);
    if (picture) formData.append("picture", picture);

    try {
      const response = await fetch('/api/edit-profile', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      console.log("Profile updated:", data);
      localStorage.setItem('university', university);
      navigate('/profile'); // Redirect to profile page after save
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPicture(file);
      setPreview(URL.createObjectURL(file)); // Create preview URL
    }
  };

  return (
    <div className="profile-container">
      <h2>Edit Profile</h2>

      {/* Profile Image Preview */}
      <div className="image-preview">
        <img src={preview || "default-avatar.png"} alt="Profile Preview" />
      </div>

      <div className="form-group">
        <label>Upload Picture (Optional)</label>
        <input 
          type="file" 
          onChange={handleImageChange} 
          style={{ padding: '10px' }}
        />
      </div>

      <div className="form-group">
        <label>Name (Required)</label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
      </div>

      <div className="form-group">
        <label>Phone (Required)</label>
        <input 
          type="text" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          required 
        />
      </div>

      <div className="form-group">
        <label>Location (Required)</label>
        <input 
          type="text" 
          value={location} 
          onChange={(e) => setLocation(e.target.value)} 
          required 
        />
      </div>

      <div className="form-group">
        <label>School (Required)</label>
        <input 
          type="text" 
          value={school} 
          onChange={(e) => setSchool(e.target.value)} 
          required 
        />
      </div>

      <div className="form-group">
        <label>Department (Required)</label>
        <input 
          type="text" 
          value={department} 
          onChange={(e) => setDepartment(e.target.value)} 
          required 
        />
      </div>

      <div className="form-group">
        <label>University (Required)</label>
        <input 
          type="text" 
          value={university} 
          onChange={(e) => setUniversity(e.target.value)} 
          required 
        />
      </div>

      <div className="form-group">
        <label>Bio (Required)</label>
        <textarea 
          value={bio} 
          onChange={(e) => setBio(e.target.value)} 
          required 
        />
      </div>

      <button 
        onClick={handleSave} 
        className="save-button"
      >
        Save Changes
      </button>
    </div>
  );
};

export default EditProfilePage;
