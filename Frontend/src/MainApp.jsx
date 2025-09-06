import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Section from './components/Section';
import { projectsAPI } from './services/api';

function MainApp({ onLogout }) {
  const [activeSection, setActiveSection] = useState('uiux');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const [userProjectCount, setUserProjectCount] = useState(0);
  const [userLikesCount, setUserLikesCount] = useState(0);

  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
      setUser(storedUser);
    } catch {
      setUser(null);
    }
    fetchProjects(activeSection);
  }, [activeSection]);

  const fetchProjects = async (section) => {
    try {
      setLoading(true);
      const response = await projectsAPI.getAll({ section }); 
      setProjects(response);
      computeUserStats(response);
    } catch (err) {
      setError('Failed to load projects');
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const computeUserStats = (allProjects) => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
      if (!storedUser) {
        setUserProjectCount(0);
        setUserLikesCount(0);
        return;
      }
      const authored = allProjects.filter(p => p.author && (p.author.email === storedUser.email || p.author.username === storedUser.username));
      setUserProjectCount(authored.length);
      const likes = authored.reduce((sum, p) => sum + (Array.isArray(p.likes) ? p.likes.length : 0), 0);
      setUserLikesCount(likes);
    } catch {
      setUserProjectCount(0);
      setUserLikesCount(0);
    }
  };

  const handleUpload = async (project) => {
    try {
      await fetchProjects(activeSection);
    } catch (err) {
      console.error('Error adding project:', err);
    }
  };
  
  const getSectionData = () => {
    switch (activeSection) {
      case 'uiux':
        return {
          title: 'UI/UX Design',
          description: 'Discover stunning designs and prototypes.',
          projects: projects
        };
      case 'frontend':
        return {
          title: 'Frontend Development',
          description: 'Explore interactive user interfaces.',
          projects: projects
        };
      case 'backend':
        return {
          title: 'Backend Development',
          description: 'Dive into server-side implementations.',
          projects: projects
        };
      case 'fullstack':
        return {
          title: 'Full-Stack Development',
          description: 'Complete end-to-end applications.',
          projects: projects
        };
      default:
        return {
          title: 'UI/UX Design',
          description: 'Discover stunning designs.',
          projects: projects
        };
    }
  };
  
  const sectionData = getSectionData();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onUpload={handleUpload}
        user={user}
        onLogout={onLogout}
        projectCount={userProjectCount}
        likesCount={userLikesCount}
      />
      {error && (
        <div className="mx-4 mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
          <p className="text-red-700">{error}</p>
        </div>
      )}
      <Section
        section={activeSection}
        title={sectionData.title}
        description={sectionData.description}
        projects={sectionData.projects}
      />
    </div>
  );
}

export default MainApp;