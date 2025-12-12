import { useState, useRef } from 'react';
import type { MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { PortfolioProject } from '../data/portfolioData';
import BottomNav from './BottomNav';
import ImageModal from './ImageModal';
import './ProjectModal.css';

interface ProjectModalProps {
    project: PortfolioProject;
    onClose: () => void;
}

// Image item component with 3D tilt + glare effect (same as PortfolioCard)
interface TiltImageProps {
    src: string;
    alt: string;
    onClick: () => void;
}

const TiltImage: React.FC<TiltImageProps> = ({ src, alt, onClick }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
    const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
    const [isHovering, setIsHovering] = useState(false);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Calculate mouse position relative to center (-1 to 1)
        const mouseX = (e.clientX - centerX) / (rect.width / 2);
        const mouseY = (e.clientY - centerY) / (rect.height / 2);

        // Calculate tilt (max ±15 degrees)
        const maxTilt = 15;
        const rotateY = mouseX * maxTilt;
        const rotateX = -mouseY * maxTilt;

        setTilt({ rotateX, rotateY });

        // Calculate glare position (0 to 100)
        setGlarePosition({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
        });
    };

    const handleMouseEnter = () => {
        setIsHovering(true);
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        setTilt({ rotateX: 0, rotateY: 0 });
        setGlarePosition({ x: 50, y: 50 });
    };

    const containerStyle: React.CSSProperties = {
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: isHovering ? 'transform 50ms ease-out' : 'transform 300ms ease-out',
    };

    const shadowOffsetX = tilt.rotateY * 2;
    const shadowOffsetY = tilt.rotateX * -2;
    const shadowStyle = isHovering
        ? `${shadowOffsetX}px ${shadowOffsetY + 20}px 40px rgba(0, 0, 0, 0.15)`
        : '0 10px 30px rgba(0, 0, 0, 0.1)';

    return (
        <div
            ref={containerRef}
            className="project-modal-image-item"
            style={{ ...containerStyle, boxShadow: shadowStyle }}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
        >
            {/* Glare Effect */}
            <div
                className="project-modal-image-glare"
                style={{
                    opacity: isHovering ? 0.4 : 0,
                    background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.8) 0%, transparent 60%)`,
                }}
            />
            <img src={src} alt={alt} />
        </div>
    );
};

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
    const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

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
                            <TiltImage
                                key={index}
                                src={image}
                                alt={`${project.title} - ${index + 1}`}
                                onClick={() => setSelectedImageIndex(index)}
                            />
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

            {/* Image Modal */}
            <AnimatePresence>
                {selectedImageIndex !== null && (
                    <ImageModal
                        imageSrc={project.images[selectedImageIndex]}
                        imageAlt={`${project.title} - ${selectedImageIndex + 1}`}
                        backgroundImage={project.backgroundImage}
                        onClose={() => setSelectedImageIndex(null)}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default ProjectModal;
