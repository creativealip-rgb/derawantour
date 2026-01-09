import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './DestinationCard.css';

const DestinationCard = ({ destination }) => {
    return (
        <Link to={`/explore#${destination.id}`} className="destination-card">
            <div className="destination-image">
                <img src={destination.image} alt={destination.name} loading="lazy" />
                <div className="destination-overlay" />
            </div>
            <div className="destination-content">
                <span className="destination-tagline">{destination.tagline}</span>
                <h3 className="destination-name">{destination.name}</h3>
                <p className="destination-desc">{destination.description}</p>
                <div className="destination-activities">
                    {destination.activities.slice(0, 3).map((activity, idx) => (
                        <span key={idx} className="activity-tag">{activity}</span>
                    ))}
                </div>
                <span className="destination-link">
                    Explore
                    <FiArrowRight />
                </span>
            </div>
        </Link>
    );
};

export default DestinationCard;
