import { Link } from 'react-router-dom';
import { FiClock, FiUsers, FiMapPin, FiArrowRight } from 'react-icons/fi';
import './PackageCard.css';

const PackageCard = ({ pkg, variant = 'default' }) => {
    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    const lowestPrice = pkg.prices ? Math.min(...pkg.prices.map(p => p.price)) : 0;

    return (
        <div className={`package-card ${variant}`}>
            <div className="package-image">
                <img src={pkg.image} alt={pkg.name} loading="lazy" />
                <div className="package-overlay" />
                {pkg.duration && (
                    <span className="package-badge">
                        <FiClock />
                        {pkg.duration}
                    </span>
                )}
                {pkg.type && (
                    <span className="package-badge accent">
                        {pkg.type}
                    </span>
                )}
            </div>
            <div className="package-content">
                <h3 className="package-title">{pkg.name}</h3>
                <p className="package-desc">{pkg.description}</p>

                {pkg.highlights && (
                    <div className="package-highlights">
                        {pkg.highlights.slice(0, 4).map((item, idx) => (
                            <span key={idx} className="highlight-item">
                                <FiMapPin />
                                {item}
                            </span>
                        ))}
                    </div>
                )}

                {pkg.features && (
                    <div className="package-features">
                        {pkg.features.slice(0, 4).map((item, idx) => (
                            <span key={idx} className="feature-item">{item}</span>
                        ))}
                    </div>
                )}

                <div className="package-footer">
                    <div className="package-price">
                        <span className="price-label">Mulai dari</span>
                        <span className="price-value">{formatPrice(lowestPrice)}</span>
                        <span className="price-unit">/orang</span>
                    </div>
                    <Link to={`/paket/${pkg.id}`} className="btn btn-primary btn-sm">
                        Lihat Detail
                        <FiArrowRight />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PackageCard;
