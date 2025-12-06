import { useState, useRef, MouseEvent } from 'react';

interface PortfolioCardProps {
    title: string;
    image: string;
    style?: React.CSSProperties;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ title, image, style }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
    const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
    const [isHovering, setIsHovering] = useState(false);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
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

    const cardStyle: React.CSSProperties = {
        ...style,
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
            ref={cardRef}
            className="portfolio-card"
            style={{ ...cardStyle, boxShadow: shadowStyle }}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Glare Effect */}
            <div
                className="card-glare"
                style={{
                    opacity: isHovering ? 0.4 : 0,
                    background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.8) 0%, transparent 60%)`,
                }}
            />

            {/* Card Content */}
            <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <div className="card-image-container">
                    <img src={image} alt={title} className="card-image" />
                </div>
            </div>
        </div>
    );
};

export default PortfolioCard;
