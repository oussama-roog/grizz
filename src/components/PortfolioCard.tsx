interface PortfolioCardProps {
    title: string;
    image: string;
    style?: React.CSSProperties;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ title, image, style }) => {
    return (
        <div className="portfolio-card" style={style}>
            {/* Card Title */}
            <span className="card-title">{title}</span>

            {/* Card Image Container */}
            <div className="card-image-container">
                <img src={image} alt={title} className="card-image" />
            </div>
        </div>
    );
};

export default PortfolioCard;
