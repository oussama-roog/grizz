import { useState, useRef, useEffect, useCallback } from 'react';
import PortfolioCard from './PortfolioCard';
import './WheelCarousel.css';
import type { PortfolioProject } from '../data/portfolioData';

interface WheelCarouselProps {
    cards: PortfolioProject[];
    onProjectClick: (project: PortfolioProject) => void;
}

const WheelCarousel: React.FC<WheelCarouselProps> = ({ cards, onProjectClick }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState(0);
    const velocityRef = useRef(0);
    const animationRef = useRef<number | null>(null);
    const isAnimatingRef = useRef(false);
    const isDraggingRef = useRef(false);
    const startXRef = useRef(0);

    // Wheel configuration - CENTER at right edge (100vw), radius = 100vw
    const getWheelConfig = useCallback(() => {
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1920;
        const vh = typeof window !== 'undefined' ? window.innerHeight : 1080;

        return {
            // Wheel center is exactly at the right edge of the viewport
            centerX: vw, // 100% of viewport width
            centerY: vh / 2,
            radiusX: vw / 2, // Horizontal radius (width)
            radiusY: vw / 3, // Vertical radius (height) - creates oval shape
        };
    }, []);

    const [wheelConfig, setWheelConfig] = useState(getWheelConfig);

    useEffect(() => {
        const handleResize = () => setWheelConfig(getWheelConfig());
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [getWheelConfig]);

    // Animation loop for momentum
    const animate = useCallback(() => {
        // Apply friction
        velocityRef.current *= 0.95;

        // Update rotation
        if (Math.abs(velocityRef.current) > 0.0001) {
            setRotation(prev => prev + velocityRef.current);
            animationRef.current = requestAnimationFrame(animate);
        } else {
            isAnimatingRef.current = false;
            animationRef.current = null;
        }
    }, []);

    // Start animation loop
    const startAnimation = useCallback(() => {
        if (!isAnimatingRef.current) {
            isAnimatingRef.current = true;
            animationRef.current = requestAnimationFrame(animate);
        }
    }, [animate]);

    // Handle wheel scroll - INFINITE
    const handleWheel = useCallback((e: WheelEvent) => {
        // e.preventDefault(); // Remove preventDefault to allow normal page interaction if needed, but for wheel usually we want it

        // Add velocity based on scroll delta
        const scrollSensitivity = 0.0008;
        velocityRef.current += e.deltaY * scrollSensitivity;

        // Start animation
        startAnimation();
    }, [startAnimation]);

    // Track drag state to distinguish click from drag
    const handleMouseDown = (e: React.MouseEvent) => {
        isDraggingRef.current = false;
        startXRef.current = e.clientX;
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (Math.abs(e.clientX - startXRef.current) > 5) {
            isDraggingRef.current = true;
        }
    };

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Listen on document for better scroll capture
        document.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            document.removeEventListener('wheel', handleWheel);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [handleWheel]);

    // Calculate card positions along the LEFT arc of the wheel (visible part)
    const getCardPosition = (index: number, totalCards: number) => {
        const { centerX, centerY, radiusX, radiusY } = wheelConfig;

        // Cards distributed around the full ellipse for infinite scrolling
        const anglePerCard = (Math.PI * 2) / totalCards;
        const baseAngle = index * anglePerCard;

        // Add rotation (continuous, no wrapping needed for position calc)
        const angle = baseAngle + rotation;

        // Position on the ellipse (oval shape)
        const x = centerX + radiusX * Math.cos(angle + Math.PI); // +PI to put cards on LEFT side
        const y = centerY + radiusY * Math.sin(angle + Math.PI);

        // Calculate scale based on x position (cards closer to left edge = smaller)
        const normalizedX = (x - (centerX - radiusX)) / (radiusX * 0.8);
        const scale = 0.7 + Math.max(0, Math.min(0.3, (1 - normalizedX) * 0.5));

        // Z-index: cards more toward center of screen = higher
        const zIndex = Math.round(100 - Math.abs(y - centerY) / 10);

        // Visibility: only show cards on the visible left portion
        const isVisible = x < centerX && x > -400;

        return { x, y, scale, zIndex, isVisible, angle };
    };

    return (
        <div ref={containerRef} className="wheel-carousel">
            {/* Logo in center of wheel */}
            <div
                className="wheel-logo"
                style={{
                    right: `0%`,
                    top: `50%`,
                }}
            >
                <img src="/Logo.svg" alt="Logo" />
            </div>

            {/* Cards */}
            {cards.map((card, index) => {
                const { x, y, scale, zIndex, isVisible } = getCardPosition(index, cards.length);

                if (!isVisible) return null;

                return (
                    <div
                        key={card.id}
                        className="wheel-card-wrapper"
                        style={{
                            transform: `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`,
                            zIndex,
                            opacity: Math.min(1, scale + 0.2),
                            cursor: 'pointer', // Suggest clickability
                        }}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onClick={() => {
                            if (!isDraggingRef.current) {
                                onProjectClick(card);
                            }
                        }}
                    >
                        <PortfolioCard
                            title={card.title}
                            image={card.images[0]}
                        />
                    </div>
                );
            })}
        </div>
    );
};

export default WheelCarousel;
