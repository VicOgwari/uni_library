import React, { useState, useRef, useEffect } from 'react';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from '../friebaseConfig';
import './BlogCanvas.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faImage, faLink, faPalette, faSave, faUpload } from '@fortawesome/free-solid-svg-icons';


const BlogCanvas = ({userId, blogID}) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [images, setImages] = useState([]);
  const [content, setContent] = useState('');
  const [fontSize, setFontSize] = useState(32);
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [isUnsaved, setIsUnsaved] = useState(false);
  const [isFinalized, setIsFinalized] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const editorRef = useRef(null);
  let blogId = '';

  const colors = ['#f0f8ff', '#f5f5dc', '#ffe4e1', '#e6e6fa', '#f0fff0'];
  let colorIndex = 0;

  useEffect(() => {
    window.scrollTo(0, 0);
    const userName = localStorage.getItem('userName');

    if (userName) {
      setAuthor(userName);
    }
    if(blogID != ''){
      blogId = blogID;
    }
    
  }, []);

  useEffect(() => {
    const fetchBlogPost = async () => {
      try {
        const response = await fetch(`/api/blogs/${blogId}`);
        if (response.ok) {
          const blogData = await response.json();
          setTitle(blogData.title);
          setContent(blogData.content);
          setFontSize(blogData.fontSize || 32);
          setBackgroundColor(blogData.backgroundColor || '#ffffff');
          setImages(blogData.images || []);
        } else {
          console.error("Blog not found or error fetching blog.");
        }
      } catch (error) {
        console.error("Error fetching blog post:", error);
      }
    };

    if (blogId) {
      fetchBlogPost(); // Fetch blog post on component load
    }
  }, [blogId]);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = content; // Set editor content
    }
  }, [content]);

  // Handle title change
  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    setIsUnsaved(true);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevent default Enter key behavior
      document.execCommand('insertHTML', false, '<p><br/></p>');
      setIsUnsaved(true); // Mark content as unsaved
    }
  };

  const insertAtCursor = (html) => {
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand('insertHTML', false, html); // Insert HTML at the cursor
      setIsUnsaved(true); // Mark as unsaved for persistence
    }
  };
  
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const placeholderId = `placeholder-${Date.now()}`;
      // Insert a placeholder image or spinner in the editor
      insertAtCursor(`<img id="${placeholderId}" src="path/to/spinner.gif" class="inserted-image" alt="Uploading image..."/>`);
  
      const storageRef = ref(storage, `blog_images/${file.name}_${Date.now()}`);
      try {
        // Upload the file
        await uploadBytes(storageRef, file);

        const imageUrl = await getDownloadURL(storageRef);
        setImages((prevImages) => [
            ...prevImages,
            { url: imageUrl, altText: `${file.name}` },
        ]);
  
        // Replace the placeholder with the uploaded image URL
        const placeholderImage = document.getElementById(placeholderId);
        if (placeholderImage) {
          placeholderImage.src = imageUrl;
          placeholderImage.alt = "Blog image";
        }
      } catch (error) {
        console.error("Error uploading image:", error);
      }
      console.log("Images: ", images);
    }
  };
  

  
  // Change writing area background color in a loop
  const cycleBackgroundColor = () => {
    colorIndex = (colorIndex + 1) % colors.length;
    setBackgroundColor(colors[colorIndex]);
    setIsUnsaved(true);
  };

  const handleSave = async (isFinalizing = false) => {
    try {
      // Prepare blog data
      const blogData = {
        author,
        authorId: userId,
        title,
        content: editorRef.current.innerHTML,
        fontSize,
        backgroundColor,
        images,
        ...(isFinalizing && { finalized: true }), // Add 'finalized' property if finalizing
      };
  
      const url = blogId
        ? `http://localhost:3500/api/blogs/${blogId}/finalize`
        : 'http://localhost:3500/api/blogs';
  
      const method = blogId ? 'PATCH' : 'POST';
  
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(blogData),
      });
  
      const data = await response.json();
  
      if(!blogId && data.blog._id){
        blogId = data.blog._id; 
        console.log("Blog ID:", data.blog._id);
      }
      console.log("Blog ID:", blogId);
  
      setIsUnsaved(false); // Mark as saved
      if (isFinalizing) {
        setIsFinalized(true);
        alert("Blog has been finalized but not published!");
      } else {
        console.log("Blog saved!");
        alert("Blog has been saved but not finalized!");
      }
    } catch (error) {
      console.error("Error saving or finalizing blog post:", error);
    }
  };
  

  // Publish the blog
  const handlePublish = async () => {
    if (!isFinalized) {
      alert("Please finalize the blog before publishing.");
      return;
    }
    try {
      const response = await fetch(`http://localhost:3500/api/blogs/${blogId}/publish`, {
        method: 'PATCH',
      });
      if (response.ok) {
        setIsPublished(true);
        alert("Blog has been published.");
      } else {
        throw new Error('Failed to publish blog.');
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="blog-canvas" onKeyDown={handleKeyDown}>
      {/* Toolbar */}
      <div className="toolbar">
        <label className="tool-button" title="Add Image">
          <FontAwesomeIcon icon={faImage} />
          <input type="file" onChange={handleImageUpload} multiple style={{ display: 'none' }} />
        </label>
        <button className="tool-button" onClick={cycleBackgroundColor} title="Change Background">
          <FontAwesomeIcon icon={faPalette} />
        </button>
        <button className="tool-button" onClick={() => {handleSave()}} title="Save">
          <FontAwesomeIcon icon={faSave} />
        </button>
        <button className="tool-button publish-btn" onClick={handlePublish} title="Publish">
          <FontAwesomeIcon icon={faUpload} />
        </button>
        <button onClick={() => handleSave(true)} disabled={isFinalized}>
          {isFinalized ? "Finalized" : "Finalize"}
        </button>
        <button onClick={handlePublish} disabled={isPublished || !isFinalized}>
          {isPublished ? "Published" : "Publish"}
        </button>
      </div>

      {/* Editor Area */}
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
    </div>
  );
};

export default BlogCanvas;
