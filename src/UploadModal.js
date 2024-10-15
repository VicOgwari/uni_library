import React, { useState } from 'react';
import Modal from 'react-modal';

const UploadModal = ({ isOpen, onRequestClose, onSubmit }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = () => {
    onSubmit(title);
    setTitle('');
  };

  return (

      <Modal
        isOpen={isOpen}
        onRequestClose={onRequestClose}
        contentLabel="Name Your Lecture"
      >

        <div style={{display: 'flex',
           justifyContent: 'center', alignItems: 'center', 
           flexDirection: 'column'}}>
        <h2>Name Your Lecture</h2>

          <input
            style={{marginTop: '20px'}}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter lecture title"
          />

          
      
        <div style={{marginTop: '25px', display: 'flex',}}>
          <button style={{marginInlineEnd: '30px'}} onClick={handleSubmit}>Submit</button>
          <button onClick={onRequestClose}>Cancel</button>
        </div>

        </div>

      </Modal>

     
  );
};

export default UploadModal;
