import { Link } from 'react-router-dom';
import { FiHome, FiStar, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { cottages } from '../../data/services';
import './ServicePage.css';

const Cottage = () => {
    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    const renderStars = (count) => {
        return Array(count).fill(0).map((_, idx) => <FiStar key={idx} />);
    };

    return (
        <main className="service-page">
            {/* Hero */}
            <section className="service-hero">
                <div className="service-hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&q=80"
                        alt="Cottage"
                    />
                    <div className="service-hero-overlay" />
                </div>
                <div className="container">
                    <div className="service-hero-content">
                        <span className="service-badge"><FiHome /> Akomodasi</span>
                        <h1>Cottage & Penginapan</h1>
                        <p>
                            Berbagai pilihan cottage dan penginapan di Pulau Derawan dengan fasilitas lengkap
                            dan view laut yang memukau.
                        </p>
                    </div>
                </div>
            </section>

            <div className="container">
                {/* Cottages List */}
                <section className="service-section">
                    <h2>Pilihan Cottage</h2>
                    <p className="section-desc">
                        Semua cottage terletak strategis dengan akses mudah ke dermaga dan pantai.
                    </p>
                    <div className="cottages-grid">
                        {cottages.map((cottage) => (
                            <div key={cottage.id} className="cottage-card">
                                <div className="cottage-image">
                                    <img src={cottage.image} alt={cottage.name} loading="lazy" />
                                </div>
                                <div className="cottage-content">
                                    <div className="cottage-header">
                                        <h3>{cottage.name}</h3>
                                        <div className="cottage-rating">
                                            {renderStars(cottage.rating)}
                                        </div>
                                    </div>
                                    <div className="cottage-features">
                                        {cottage.features.map((feature, idx) => (
                                            <span key={idx} className="cottage-feature">{feature}</span>
                                        ))}
                                    </div>
                                    <div className="cottage-footer">
                                        <div className="cottage-price">
                                            <span className="price-value">{formatPrice(cottage.price)}</span>
                                            <span className="price-unit">/{cottage.priceUnit}</span>
                                        </div>
                                        <a
                                            href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Halo, saya ingin booking ${cottage.name}. Mohon info ketersediaan.`)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-primary btn-sm"
                                        >
                                            Booking
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className="service-cta">
                    <div className="cta-card">
                        <h3>Ingin Paket Lengkap?</h3>
                        <p>Dapatkan harga spesial dengan memesan paket wisata yang sudah termasuk penginapan.</p>
                        <div className="cta-actions">
                            <Link to="/paket/private-standart" className="btn btn-primary">
                                Private Trip <FiArrowRight />
                            </Link>
                            <a
                                href="https://wa.me/6281234567890"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary"
                            >
                                <FaWhatsapp /> Tanya Kami
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Cottage;
