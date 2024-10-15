import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ProfilePage = ({ currentUser }) => {
  const { userId } = useParams(); // Get userId from the URL
  const [userData, setUserData] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Mock fetch function to load user profile based on userId
    const fetchUserData = async (id) => {
      // Fetch the user data from the backend using the userId
      const user = await fetch(`/api/users/${id}`).then((res) => res.json());
      setUserData(user);

      // Check if the current user is following this user
      if (currentUser.following.includes(id)) {
        setIsFollowing(true);
      }
    };

    if (userId) {
      fetchUserData(userId);
    }
  }, [userId, currentUser]);

  const handleFollow = () => {
    // Logic to follow/unfollow user (API call)
    if (isFollowing) {
      // Unfollow user
      fetch(`/api/users/${userId}/unfollow`, { method: 'POST' }).then(() => {
        setIsFollowing(false);
      });
    } else {
      // Follow user
      fetch(`/api/users/${userId}/follow`, { method: 'POST' }).then(() => {
        setIsFollowing(true);
      });
    }
  };

  if (!userData) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="profile-header" style={{ display: 'flex', alignItems: 'center', padding: '20px' }}>
        <img 
          src={userData.profileImage || "https://via.placeholder.com/150"} 
          alt="Profile" 
          style={{ borderRadius: '50%', width: '150px', height: '150px', marginRight: '20px' }} 
        />
        <div>
          <h2>{userData.name}</h2>
          <p style={{ fontStyle: 'italic' }}>Bio: {userData.bio || 'No bio available'}</p>
          <button onClick={handleFollow}>
            {isFollowing ? 'Unfollow' : 'Follow'}
          </button>
        </div>
      </div>

      <div className="profile-details" style={{ padding: '20px' }}>
        <h3>Basic Information</h3>
        <p><strong>Email:</strong> {userData.email}</p>
        <p><strong>Location:</strong> {userData.location || 'Not available'}</p>

        <h3>Achievements</h3>
        <p>Contributed <strong>{userData.documentsContributed}</strong> documents</p>
        <p>Earned <strong>{userData.badges}</strong> badges</p>

        <h3>Recent Activity</h3>
        {userData.recentActivity.map((activity, index) => (
          <p key={index}><strong>Last uploaded:</strong> {activity.title}</p>
        ))}
      </div>
    </div>
  );
};

export default ProfilePage;
