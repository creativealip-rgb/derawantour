import { Link } from 'react-router-dom';
import { FiArrowRight, FiHome, FiAnchor, FiTruck, FiStar, FiCalendar } from 'react-icons/fi';
import './ServiceCard.css';

const icons = {
    home: FiHome,
    ship: FiAnchor,
    car: FiTruck,
    star: FiStar,
    calendar: FiCalendar
};

const ServiceCard = ({ service }) => {
    const IconComponent = icons[service.icon] || FiHome;

    return (
        <Link to={`/layanan/${service.id}`} className="service-card">
            <div className="service-image">
                <img src={service.image} alt={service.name} loading="lazy" />
                <div className="service-overlay" />
            </div>
            <div className="service-content">
                <div className="service-icon">
                    <IconComponent />
                </div>
                <h3 className="service-name">{service.name}</h3>
                <p className="service-desc">{service.description}</p>
                <span className="service-link">
                    Lihat Layanan
                    <FiArrowRight />
                </span>
            </div>
        </Link>
    );
};

export default ServiceCard;
