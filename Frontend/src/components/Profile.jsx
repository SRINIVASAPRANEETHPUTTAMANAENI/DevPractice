import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User as UserIcon, LogOut, Calendar } from 'lucide-react';
import { projectsAPI } from '../services/api';
import ProjectCard from './ProjectCard';

const Profile = ({ onLogout }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true);
        // We'll need a new API call to get user and projects
        const response = await fetch(`http://localhost:5000/api/users/${id}`);
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.msg || 'Failed to fetch user data');
        }

        setUser(data.user);
        setProjects(data.projects);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching profile data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [id]);

  const totalLikes = projects?.reduce((sum, p) => sum + (p.likes?.length || 0), 0);
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-600 text-lg">{error}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600 text-lg">User not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl flex items-center justify-center shadow-lg">
              <UserIcon className="w-12 h-12 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{user.username || 'User'}</h1>
              <p className="text-gray-600">{user.email}</p>
              <div className="flex items-center space-x-2 text-gray-500 mt-2 text-sm">
                <Calendar className="w-4 h-4" />
                <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          <div className="flex space-x-4 mt-6">
            <div className="bg-gray-100 rounded-xl p-4 text-center w-full">
              <div className="text-xl font-bold text-blue-600">{projects.length}</div>
              <div className="text-sm text-gray-500">Total Projects</div>
            </div>
            <div className="bg-gray-100 rounded-xl p-4 text-center w-full">
              <div className="text-xl font-bold text-yellow-500">{totalLikes}</div>
              <div className="text-sm text-gray-500">Total Likes</div>
            </div>
          </div>
          <div className="flex justify-end mt-4">
             <button
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">My Projects</h2>
        
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-600">
            This user has not uploaded any projects yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;