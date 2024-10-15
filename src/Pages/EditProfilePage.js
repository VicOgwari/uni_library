import React, { useState } from 'react';

const EditProfilePage = () => {
  // State to manage form inputs
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [phone, setPhone] = useState("+123456789");
  const [bio, setBio] = useState("Software Engineer with a love for technology.");
  const [location, setLocation] = useState("New York, USA");

  const handleSave = () => {
    // Logic to save changes (e.g., API call)
    console.log("Profile saved:", { name, email, phone, bio, location });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Edit Profile</h2>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label>Name</label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          style={{ width: '100%', padding: '10px' }}
        />
      </div>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label>Email</label>
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          style={{ width: '100%', padding: '10px' }}
        />
      </div>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label>Phone</label>
        <input 
          type="text" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          style={{ width: '100%', padding: '10px' }}
        />
      </div>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label>Location</label>
        <input 
          type="text" 
          value={location} 
          onChange={(e) => setLocation(e.target.value)} 
          style={{ width: '100%', padding: '10px' }}
        />
      </div>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label>Bio</label>
        <textarea 
          value={bio} 
          onChange={(e) => setBio(e.target.value)} 
          style={{ width: '100%', padding: '10px', height: '100px' }}
        />
      </div>

      <button 
        onClick={handleSave} 
        style={{ padding: '10px 20px', backgroundColor: 'blue', color: 'white', border: 'none' }}
      >
        Save Changes
      </button>
    </div>
  );
};

export default EditProfilePage;
