import React, { useState, useRef } from 'react';
import './BlogCanvas.css';

const BlogCanvas = () => {
  const [title, setTitle] = useState('');
  const [fontSize, setFontSize] = useState(32);
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [isUnsaved, setIsUnsaved] = useState(false);
  const editorRef = useRef(null); // Reference for the contenteditable div

  // Handle title change
  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    setIsUnsaved(true);
  };

  // Handle image insertion at the cursor position
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imgSrc = URL.createObjectURL(file);
      const imgElement = `<img src="${imgSrc}" class="inserted-image" alt="uploaded"/>`;
      insertAtCursor(imgElement);
    }
  };

  // Insert content (image or text) at the current cursor position
  const insertAtCursor = (content) => {
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand('insertHTML', false, content);
      setIsUnsaved(true);
    }
  };

  // Change writing area background color
  const changeBackgroundColor = (color) => {
    setBackgroundColor(color);
    setIsUnsaved(true);
  };

  // Handle save
  const handleSave = () => {
    setIsUnsaved(false);
    console.log('Blog saved!');
  };

  // Handle publish
  const handlePublish = () => {
    console.log('Blog published!');
  };

  return (
    <div className="blog-canvas">
      <div className="left-toolbar">
        {/* Buttons */}
        <label className="tool-button">
          Add Image
          <input type="file" onChange={handleImageUpload} style={{ display: 'none' }} />
        </label>
        <button className="tool-button" onClick={() => changeBackgroundColor('#f0f8ff')}>Change Background</button>
        <button className="tool-button publish-btn" onClick={handlePublish}>Publish</button>
      </div>

      <div className="editor-container" style={{ backgroundColor: backgroundColor }}>
        {/* Blog Title */}
        <input
          type="text"
          className="blog-title"
          style={{ fontSize: `${fontSize}px` }}
          placeholder="Enter blog title"
          value={title}
          onChange={handleTitleChange}
        />

        {/* Contenteditable Div */}
        <div
          ref={editorRef}
          className="blog-content"
          contentEditable={true}
          placeholder="Start writing your blog..."
          suppressContentEditableWarning={true}
        ></div>
      </div>

      {/* Save Button */}
      <button
        className={`save-btn ${isUnsaved ? 'unsaved' : ''}`}
        onClick={handleSave}
      >
        Save
      </button>
    </div>
  );
};

export default BlogCanvas;
