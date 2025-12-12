import { motion } from 'framer-motion';
import type { PortfolioProject } from '../data/portfolioData';

interface ProjectModalProps {
    project: PortfolioProject;
    onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
    return (
        <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0, scale: 0.8 }} // Start slightly smaller and transparent
            animate={{ opacity: 1, scale: 1 }}   // Zoom in to full size
            exit={{ opacity: 0, scale: 0.8 }}    // Zoom out on exit
            transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.8 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: 'var(--color-background)', // Match home page
                zIndex: 1000,
                overflowY: 'auto', // Allow scrolling if content is long
                padding: '40px',
                color: 'var(--color-text)',
            }}
        >
            <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--color-text)',
                            fontSize: '2rem',
                            cursor: 'pointer',
                            opacity: 0.7,
                            transition: 'opacity 0.2s',
                            padding: '10px',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}
                    >
                        ✕
                    </button>
                </div>




            </div>
        </motion.div>
    );
};

export default ProjectModal;
