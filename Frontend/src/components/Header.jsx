import React, { useState } from 'react';
import { Upload, Code, Database, Globe, Palette, User as UserIcon, LogOut, Rocket } from 'lucide-react';
import UploadModal from './UploadModal';
import { useNavigate } from 'react-router-dom';

const Header = ({
  activeSection,
  setActiveSection,
  onUpload,
  user,
  onLogout,
  projectCount = 0,
  likesCount = 0
}) => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const navigate = useNavigate();

  const sections = [
    { id: 'uiux', label: 'UI/UX', icon: Palette },
    { id: 'frontend', label: 'Frontend', icon: Code },
    { id: 'backend', label: 'Backend', icon: Database },
    { id: 'fullstack', label: 'Full-Stack', icon: Globe }
  ];

  const handleUploadClick = () => {
    setShowUploadModal(true);
  };

  const handleProfileClick = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.id) {
      navigate(`/profile/${user.id}`);
    } else {
      console.error("User ID not found in localStorage. Redirecting to login.");
      navigate('/login');
    }
  };

  const handleLogoutClick = () => {
    onLogout();
  };
  
  const handleDeployClick = () => {
    // This will be implemented in the next step
    alert("Deploy functionality coming soon!");
  };

  return (
    <>
      <header className="bg-white/95 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    DevPractice
                  </h1>
                  <p className="text-xs text-gray-500 -mt-1">Project Showcase</p>
                </div>
              </div>
              <nav className="hidden lg:flex space-x-1 items-center">
                {sections.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveSection(id)}
                    className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                      activeSection === id
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg transform scale-105'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/80'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </button>
                ))}
                <div className="flex items-center space-x-4 ml-3">
                  <button
                    onClick={handleUploadClick}
                    className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2.5 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 font-medium"
                  >
                    <Upload className="w-4 h-4" />
                    <span className="hidden sm:block">Upload Project</span>
                  </button>
                  <div className="flex flex-col items-center">
                    <button
                      onClick={handleDeployClick}
                      className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 shadow-lg bg-gradient-to-r from-green-500 to-teal-500 text-white hover:from-green-600 hover:to-teal-600"
                    >
                      <Rocket className="w-4 h-4" />
                      <span>Deploy Project</span>
                    </button>
                    <p className="text-xs text-gray-500 mt-1">if your project is fully ready</p>
                  </div>
                </div>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button
                  onClick={handleProfileClick}
                  className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-md focus:outline-none"
                >
                  <UserIcon className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:hidden border-t border-gray-200/50 bg-white/95 backdrop-blur-md">
          <div className="flex justify-around py-2">
            {sections.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className={`flex flex-col items-center space-y-1 p-3 rounded-xl transition-all duration-300 ${
                  activeSection === id
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>
      <UploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={onUpload}
      />
    </>
  );
};

export default Header;