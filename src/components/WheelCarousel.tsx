import { useState, useRef, useEffect, useCallback } from 'react';
import PortfolioCard from './PortfolioCard';
import './WheelCarousel.css';

interface CardData {
    id: number;
    title: string;
    image: string;
}

interface WheelCarouselProps {
    cards: CardData[];
}

const WheelCarousel: React.FC<WheelCarouselProps> = ({ cards }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [rotation, setRotation] = useState(0);
    const velocityRef = useRef(0);
    const animationRef = useRef<number | null>(null);
    const isAnimatingRef = useRef(false);

    // Wheel configuration - CENTER at right edge (100vw), radius = 100vw
    const getWheelConfig = useCallback(() => {
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1920;
        const vh = typeof window !== 'undefined' ? window.innerHeight : 1080;

        return {
            // Wheel center is exactly at the right edge of the viewport
            centerX: vw, // 100% of viewport width
            centerY: vh / 2,
            radius: vw / 2, // Radius = 100% of viewport width, so cards appear at center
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
        e.preventDefault();

        // Add velocity based on scroll delta
        const scrollSensitivity = 0.0008;
        velocityRef.current += e.deltaY * scrollSensitivity;

        // Start animation
        startAnimation();
    }, [startAnimation]);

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
        const { centerX, centerY, radius } = wheelConfig;

        // Cards distributed around the full circle for infinite scrolling
        const anglePerCard = (Math.PI * 2) / totalCards;
        const baseAngle = index * anglePerCard;

        // Add rotation (continuous, no wrapping needed for position calc)
        const angle = baseAngle + rotation;

        // Position on the circle
        const x = centerX + radius * Math.cos(angle + Math.PI); // +PI to put cards on LEFT side
        const y = centerY + radius * Math.sin(angle + Math.PI);

        // Calculate scale based on x position (cards closer to left edge = smaller)
        const normalizedX = (x - (centerX - radius)) / (radius * 0.8);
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
                        }}
                    >
                        <PortfolioCard
                            title={card.title}
                            image={card.image}
                        />
                    </div>
                );
            })}
        </div>
    );
};

export default WheelCarousel;
