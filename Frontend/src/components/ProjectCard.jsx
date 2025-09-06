import React, { useState } from 'react';
import { ExternalLink, Github, Heart, Calendar, User, Code, Palette, Database, Globe, GitFork, Figma, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  const [showAllTech, setShowAllTech] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const navigate = useNavigate();

  if (!project) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getSectionIcon = () => {
    switch (project.section) {
      case 'uiux': return <Palette className="w-4 h-4" />;
      case 'frontend': return <Code className="w-4 h-4" />;
      case 'backend': return <Database className="w-4 h-4" />;
      case 'fullstack': return <Globe className="w-4 h-4" />;
      default: return <Code className="w-4 h-4" />;
    }
  };

  const getSectionColor = () => {
    switch (project.section) {
      case 'uiux': return 'text-pink-600 bg-pink-100';
      case 'frontend': return 'text-blue-600 bg-blue-100';
      case 'backend': return 'text-green-600 bg-green-100';
      case 'fullstack': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTechStackColor = (tech) => {
    const colors = {
      'React': 'bg-blue-100 text-blue-800', 'Vue': 'bg-green-100 text-green-800',
      'Angular': 'bg-red-100 text-red-800', 'Node.js': 'bg-green-100 text-green-800',
      'Python': 'bg-yellow-100 text-yellow-800', 'TypeScript': 'bg-blue-100 text-blue-800',
      'JavaScript': 'bg-yellow-100 text-yellow-800', 'Docker': 'bg-blue-100 text-blue-800',
      'MongoDB': 'bg-green-100 text-green-800', 'PostgreSQL': 'bg-blue-100 text-blue-800',
      'Figma': 'bg-purple-100 text-purple-800', 'Adobe XD': 'bg-pink-100 text-pink-800',
      'Sketch': 'bg-orange-100 text-orange-800', 'Design System': 'bg-indigo-100 text-indigo-800',
      'UI/UX': 'bg-pink-100 text-pink-800', 'Prototyping': 'bg-purple-100 text-purple-800',
    };
    return colors[tech] || 'bg-gray-100 text-gray-800';
  };

  const displayedTechStack = showAllTech ? project.techStack : project.techStack.slice(0, 3);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200/50 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
      <div className="relative">
        <img
          src={project.thumbnail || 'https://via.placeholder.com/600x400.png?text=No+Image+Available'}
          alt={project.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getSectionColor()}`}>
            {getSectionIcon()}
            <span className="capitalize">{project.section === 'uiux' ? 'UI/UX' : project.section}</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{project.title}</h3>
          <div className="flex items-center text-xs text-gray-500 ml-2">
            <Calendar className="w-3 h-3 mr-1" />
            {formatDate(project.createdAt)}
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {displayedTechStack.map((tech, index) => (
            <span key={index} className={`px-3 py-1 rounded-full text-xs font-medium ${getTechStackColor(tech)}`}>
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <button onClick={() => setShowAllTech(!showAllTech)} className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
              {showAllTech ? 'Show Less' : `+${project.techStack.length - 3} More`}
            </button>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
          <div className="flex items-center space-x-4 text-sm">
            <div onClick={() => navigate(`/profile/${project.author?._id}`)} className="flex items-center space-x-1 text-gray-500 hover:text-blue-600 transition-colors cursor-pointer">
              <User className="w-4 h-4" />
              <span>{project.author?.username || project.author?.email || 'Developer'}</span>
            </div>
            {project.figmaLink && (
              <a href={project.figmaLink} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 transition-colors">
                <Figma className="w-5 h-5" />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-gray-900 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 transition-colors">
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
            {project.referencedAuthorId && (
              <a href={`/profile/${project.referencedAuthorId}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 transition-colors">
                <GitFork className="w-5 h-5" />
              </a>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center space-x-1 text-sm transition-colors ${
                isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span>{project.likes?.length || 0}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;