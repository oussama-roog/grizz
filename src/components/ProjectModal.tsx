import { motion } from 'framer-motion';
import type { PortfolioProject } from '../data/portfolioData';
import BottomNav from './BottomNav';
import './ProjectModal.css';

interface ProjectModalProps {
    project: PortfolioProject;
    onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
    return (
        <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
        >
            {/* Base Layer - Logo (same position as home page) */}
            <div className="project-modal-logo">
                <img src="/Logo.svg" alt="Logo" />
            </div>

            {/* Copyright */}
            <div className="project-modal-copyright">©2025</div>

            {/* Main Content Panel - 3 Columns */}
            <div className="project-modal-panel">
                {/* Close Button */}
                <button className="project-modal-close" onClick={onClose}>
                    [ close ]
                </button>

                {/* 3-Column Layout */}
                <div className="project-modal-columns">
                    {/* Background Image (blurred) */}
                    <div
                        className="project-modal-bg-image"
                        style={{ backgroundImage: `url(${project.backgroundImage})` }}
                    />

                    {/* Left Column - Image List */}
                    <div className="project-modal-col-left">
                        {project.images.map((image, index) => (
                            <div key={index} className="project-modal-image-item">
                                <img src={image} alt={`${project.title} - ${index + 1}`} />
                            </div>
                        ))}
                    </div>

                    {/* Divider */}
                    <div className="project-modal-divider" />

                    {/* Middle Column - Project Info */}
                    <div className="project-modal-col-middle">
                        <div className="project-modal-info-row">
                            <span className="project-modal-info-text">{project.title}</span>
                            <span className="project-modal-info-text">2024</span>
                        </div>
                        <span className="project-modal-info-text">project desc</span>
                    </div>

                    {/* Divider */}
                    <div className="project-modal-divider" />

                    {/* Right Column - Empty (shows background) */}
                    <div className="project-modal-col-right" />
                </div>
            </div>

            {/* Bottom Navigation */}
            <BottomNav />
        </motion.div>
    );
};

export default ProjectModal;
