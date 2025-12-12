import { motion } from 'framer-motion';
import BottomNav from './BottomNav';
import './ImageModal.css';

interface ImageModalProps {
    imageSrc: string;
    imageAlt: string;
    backgroundImage: string;
    onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ imageSrc, imageAlt, backgroundImage, onClose }) => {
    return (
        <motion.div
            className="image-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
        >
            {/* Base Layer - Logo */}
            <div className="image-modal-logo">
                <img src="/Logo.svg" alt="Logo" />
            </div>

            {/* Copyright */}
            <div className="image-modal-copyright">©2025</div>

            {/* Blur overlays */}
            <div className="image-modal-blur-top" />
            <div className="image-modal-blur-bottom" />

            {/* Main Content Panel */}
            <div className="image-modal-panel">
                {/* Close Button */}
                <button className="image-modal-close" onClick={onClose}>
                    [ close ]
                </button>

                {/* Image Content */}
                <div className="image-modal-content">
                    {/* Background Image (blurred) */}
                    <div
                        className="image-modal-bg-image"
                        style={{ backgroundImage: `url(${backgroundImage})` }}
                    />

                    {/* Main Expanded Image */}
                    <div className="image-modal-main-image">
                        <img src={imageSrc} alt={imageAlt} />
                    </div>
                </div>
            </div>

            {/* Bottom Navigation */}
            <BottomNav />
        </motion.div>
    );
};

export default ImageModal;
