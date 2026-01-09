import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiStar, FiAward, FiSun } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { privateMaratua } from '../../data/packages';
import './PackageDetail.css';

const PrivateMaratua = ({ resortId = 'maratua-paradise' }) => {
    const resort = privateMaratua.find(r => r.id === resortId) || privateMaratua[0];

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    const itinerary = [
        { day: 1, title: 'Kedatangan di Paradise', activities: ['Penjemputan VIP di Bandara Berau', 'Transfer ekslusif ke Maratua', `Check-in di ${resort.name}`, 'Welcome drink & resort orientation', 'Free explore resort facilities', 'Romantic sunset dinner'] },
        { day: 2, title: 'Ocean Adventure', activities: ['Breakfast di resort', 'Whale Shark hunting (seasonal)', 'Snorkeling di spot eksklusif', 'Lunch di tengah laut', 'Pulau Kakaban - Danau Ubur-ubur', 'Spa treatment', 'BBQ dinner'] },
        { day: 3, title: 'Relax & Explore', activities: ['Breakfast', 'Diving session (optional)', 'Island exploration', 'Kayaking & paddleboard', 'Sunset cruise', 'Farewell dinner'] },
        { day: 4, title: 'Departure', activities: ['Leisurely breakfast', 'Check-out', 'Last photo session', 'Transfer ke Bandara Berau'] }
    ];

    const includes = [
        `3 malam di ${resort.name}`,
        'All meals (breakfast, lunch, dinner)',
        'Transfer boat eksklusif',
        'Snorkeling & diving equipment',
        'Professional underwater photography',
        'Private guide',
        'Spa treatment 1x',
        'Sunset cruise',
        'Airport transfer',
        'All entrance fees'
    ];

    const bookingUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(`Halo, saya tertarik dengan paket ${resort.name}. Mohon info lebih lanjut.`)}`;

    return (
        <main className="package-detail">
            {/* Hero */}
            <section className="package-hero">
                <div className="package-hero-bg">
                    <img src={resort.image} alt={resort.name} />
                    <div className="package-hero-overlay" />
                </div>
                <div className="container">
                    <div className="package-hero-content">
                        <span className="package-type-badge premium">🌟 Premium Resort</span>
                        <h1>{resort.name}</h1>
                        <p>{resort.description}</p>
                        <div className="package-meta">
                            <span><FiAward /> {resort.type}</span>
                            <span><FiStar /> 4 Hari 3 Malam</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container">
                <div className="package-content-grid">
                    {/* Main Content */}
                    <div className="package-main">
                        {/* Resort Features */}
                        <section className="content-section">
                            <h2><FiAward /> Fasilitas Resort</h2>
                            <div className="resort-features">
                                {resort.features.map((feature, idx) => (
                                    <div key={idx} className="resort-feature-card">
                                        <FiStar className="feature-star" />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Itinerary */}
                        <section className="content-section">
                            <h2><FiSun /> Itinerary Perjalanan</h2>
                            <div className="itinerary-timeline">
                                {itinerary.map((day, idx) => (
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
                            <h2><FiCheck /> Paket Sudah Termasuk</h2>
                            <div className="includes-grid">
                                {includes.map((item, idx) => (
                                    <div key={idx} className="include-item premium">
                                        <FiCheck className="include-check" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <aside className="package-sidebar">
                        <div className="price-card sticky premium-card">
                            <div className="premium-badge">🌟 Premium Package</div>
                            <h3>Harga Paket</h3>
                            <div className="price-table">
                                {resort.prices.map((price, idx) => (
                                    <div key={idx} className="price-row">
                                        <span className="price-pax">{price.pax}</span>
                                        <span className="price-amount premium-price">{formatPrice(price.price)}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="price-note">* Harga per orang untuk 4H3M, all-inclusive package</p>

                            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-block">
                                <FaWhatsapp />
                                Booking via WhatsApp
                            </a>

                            <Link to="/reservasi" className="btn btn-secondary btn-block">
                                Form Reservasi Online
                            </Link>

                            <div className="other-packages">
                                <h4>Resort Lainnya di Maratua</h4>
                                {privateMaratua.filter(r => r.id !== resort.id).map(otherResort => (
                                    <Link key={otherResort.id} to={`/paket/${otherResort.id}`} className="other-package-link">
                                        <span>{otherResort.name}</span>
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

export default PrivateMaratua;
