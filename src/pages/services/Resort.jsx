import { Link } from 'react-router-dom';
import { FiStar, FiArrowRight, FiCheck } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { privateMaratua } from '../../data/packages';
import './ServicePage.css';

const Resort = () => {
    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    return (
        <main className="service-page">
            {/* Hero */}
            <section className="service-hero">
                <div className="service-hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
                        alt="Resort"
                    />
                    <div className="service-hero-overlay" />
                </div>
                <div className="container">
                    <div className="service-hero-content">
                        <span className="service-badge"><FiStar /> Premium Resort</span>
                        <h1>Resort Island</h1>
                        <p>
                            Resort mewah di Pulau Maratua untuk pengalaman liburan eksklusif dan tak terlupakan.
                        </p>
                    </div>
                </div>
            </section>

            <div className="container">
                {/* Resorts List */}
                <section className="service-section">
                    <h2>Resort Pilihan</h2>
                    <p className="section-desc">
                        Resort bintang 4-5 dengan fasilitas lengkap dan pemandangan laut yang menakjubkan.
                    </p>
                    <div className="resorts-grid">
                        {privateMaratua.map((resort) => (
                            <div key={resort.id} className="resort-card">
                                <div className="resort-image">
                                    <img src={resort.image} alt={resort.name} loading="lazy" />
                                    <span className="resort-type-badge">{resort.type}</span>
                                </div>
                                <div className="resort-content">
                                    <h3>{resort.name}</h3>
                                    <p className="resort-desc">{resort.description}</p>
                                    <div className="resort-features">
                                        {resort.features.map((feature, idx) => (
                                            <div key={idx} className="resort-feature">
                                                <FiCheck /> {feature}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="resort-footer">
                                        <div className="resort-price">
                                            <span className="price-label">Mulai dari</span>
                                            <span className="price-value">{formatPrice(Math.min(...resort.prices.map(p => p.price)))}</span>
                                            <span className="price-unit">/orang (4H3M)</span>
                                        </div>
                                        <Link to={`/paket/${resort.id}`} className="btn btn-primary">
                                            Lihat Detail <FiArrowRight />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className="service-cta">
                    <div className="cta-card">
                        <h3>🌟 Pengalaman Mewah di Maratua</h3>
                        <p>Hubungi kami untuk mendapatkan penawaran terbaik dan informasi ketersediaan resort.</p>
                        <div className="cta-actions">
                            <a
                                href="https://wa.me/6281234567890"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-accent"
                            >
                                <FaWhatsapp /> Chat Sekarang
                            </a>
                            <Link to="/reservasi" className="btn btn-secondary">
                                Form Reservasi <FiArrowRight />
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Resort;
