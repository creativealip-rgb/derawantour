import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiClock, FiMapPin, FiUsers, FiCamera, FiSun, FiMoon } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { openTripPackages } from '../../data/packages';
import './PackageDetail.css';

const OpenTrip = ({ packageId = 'open-trip-3d2n' }) => {
    const pkg = openTripPackages.find(p => p.id === packageId) || openTripPackages[0];

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    const bookingUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(`Halo, saya tertarik dengan paket ${pkg.name}. Mohon info lebih lanjut.`)}`;

    return (
        <main className="package-detail">
            {/* Hero */}
            <section className="package-hero">
                <div className="package-hero-bg">
                    <img src={pkg.image} alt={pkg.name} />
                    <div className="package-hero-overlay" />
                </div>
                <div className="container">
                    <div className="package-hero-content">
                        <span className="package-type-badge">Open Trip</span>
                        <h1>{pkg.name}</h1>
                        <p>{pkg.description}</p>
                        <div className="package-meta">
                            <span><FiClock /> {pkg.duration}</span>
                            <span><FiMapPin /> {pkg.highlights.length} Destinasi</span>
                            <span><FiUsers /> Min. 2 orang</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container">
                <div className="package-content-grid">
                    {/* Main Content */}
                    <div className="package-main">
                        {/* Highlights */}
                        <section className="content-section">
                            <h2><FiMapPin /> Destinasi yang Dikunjungi</h2>
                            <div className="highlights-grid">
                                {pkg.highlights.map((item, idx) => (
                                    <div key={idx} className="highlight-card">
                                        <span className="highlight-number">{idx + 1}</span>
                                        <span className="highlight-name">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Itinerary */}
                        <section className="content-section">
                            <h2><FiSun /> Itinerary Perjalanan</h2>
                            <div className="itinerary-timeline">
                                {pkg.itinerary.map((day, idx) => (
                                    <div key={idx} className="itinerary-day">
                                        <div className="day-header">
                                            <span className="day-badge">Hari {day.day}</span>
                                            <h3>{day.title}</h3>
                                        </div>
                                        <ul className="day-activities">
                                            {day.activities.map((activity, actIdx) => (
                                                <li key={actIdx}>
                                                    <FiCheck className="check" />
                                                    {activity}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Includes */}
                        <section className="content-section">
                            <h2><FiCheck /> Fasilitas Termasuk</h2>
                            <div className="includes-grid">
                                {pkg.includes.map((item, idx) => (
                                    <div key={idx} className="include-item">
                                        <FiCheck className="include-check" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <aside className="package-sidebar">
                        <div className="price-card sticky">
                            <h3>Harga Paket</h3>
                            <div className="price-table">
                                {pkg.prices.map((price, idx) => (
                                    <div key={idx} className="price-row">
                                        <span className="price-pax">{price.pax}</span>
                                        <span className="price-amount">{formatPrice(price.price)}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="price-note">* Harga per orang, sudah termasuk semua fasilitas</p>

                            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-block">
                                <FaWhatsapp />
                                Booking via WhatsApp
                            </a>

                            <Link to="/reservasi" className="btn btn-secondary btn-block">
                                Form Reservasi Online
                            </Link>

                            <div className="other-packages">
                                <h4>Paket Open Trip Lainnya</h4>
                                {openTripPackages.filter(p => p.id !== pkg.id).map(otherPkg => (
                                    <Link key={otherPkg.id} to={`/paket/${otherPkg.id}`} className="other-package-link">
                                        <span>{otherPkg.name}</span>
                                        <FiArrowRight />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
};

export default OpenTrip;
