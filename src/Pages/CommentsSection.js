import React, { useState } from 'react';

const CommentsSection = ({ scrollToPage }) => {
  const [comments, setComments] = useState([
    { id: 1, text: 'Great explanation on page 3!', author: 'User1', replies: [] },
    { id: 2, text: 'Can you clarify the point on page 5?', author: 'User2', replies: [] },
  ]);
  const [newComment, setNewComment] = useState('');
  const [replyComment, setReplyComment] = useState(''); // For handling reply inputs
  const [replyTo, setReplyTo] = useState(null); // To know which comment is being replied to

  // Helper function to add a new comment
  const handleCommentSubmit = () => {
    const newCommentData = { id: comments.length + 1, text: newComment, author: 'CurrentUser', replies: [] };
    setComments([...comments, newCommentData]);
    setNewComment('');

    // Auto-scroll if comment contains a page reference
    const pageMatch = newComment.match(/page (\d+)/i);
    if (pageMatch) {
      const page = parseInt(pageMatch[1], 10);
      scrollToPage(page); // Scroll to the detected page
    }
  };

  // Helper function to handle replies to comments
  const handleReplySubmit = (commentId) => {
    const updatedComments = comments.map((comment) => {
      if (comment.id === commentId) {
        return {
          ...comment,
          replies: [...comment.replies, { text: replyComment, author: 'CurrentUser' }],
        };
      }
      return comment;
    });

    setComments(updatedComments);
    setReplyComment(''); // Clear reply input
    setReplyTo(null); // Reset replyTo state
  };

  return (
    <div>
      <h3>Comments</h3>
      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        {comments.map((comment) => (
          <div key={comment.id} style={{ marginBottom: '15px' }}>
            <p><strong>{comment.author}:</strong> {comment.text}</p>

            {/* Display replies if any */}
            {comment.replies.length > 0 && (
              <div style={{ marginLeft: '20px' }}>
                {comment.replies.map((reply, index) => (
                  <p key={index}><strong>{reply.author}:</strong> {reply.text}</p>
                ))}
              </div>
            )}

            {/* Reply input */}
            {replyTo === comment.id ? (
              <>
                <input
                  type="text"
                  value={replyComment}
                  onChange={(e) => setReplyComment(e.target.value)}
                  placeholder="Write a reply..."
                  style={{ width: '80%', marginTop: '5px', padding: '5px' }}
                />
                <button onClick={() => handleReplySubmit(comment.id)}>Reply</button>
              </>
            ) : (
              <button onClick={() => setReplyTo(comment.id)}>Reply</button>
            )}
          </div>
        ))}
      </div>

      {/* Add new comment */}
      <input
        type="text"
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
        placeholder="Add a comment..."
        style={{ width: '100%', marginTop: '10px', padding: '5px' }}
      />
      <button onClick={handleCommentSubmit}>Submit</button>
    </div>
  );
};

export default CommentsSection;
