import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiHome, FiStar, FiWifi, FiDroplet } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { privateDerawan, openTripPackages } from '../../data/packages';
import './PackageDetail.css';

const PrivateDerawan = ({ cottageId = 'private-standart' }) => {
    const cottage = privateDerawan.find(c => c.id === cottageId) || privateDerawan[0];

    const formatPrice = (price) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    // Sample itinerary for private trips
    const itinerary = [
        { day: 1, title: 'Kedatangan & Check-in', activities: ['Penjemputan di Bandara/Pelabuhan', 'Transfer ke Pulau Derawan', `Check-in di ${cottage.cottage}`, 'Free explore Pulau Derawan', 'Welcome dinner'] },
        { day: 2, title: 'Island Hopping', activities: ['Sarapan pagi di cottage', 'Pulau Kakaban - Danau Ubur-ubur', 'Snorkeling di Maratua', 'Makan siang', 'Pulau Sangalaki - Penyu & Manta Ray', 'Kembali ke cottage', 'Sunset di dermaga'] },
        { day: 3, title: 'Labuan Cermin & Kepulangan', activities: ['Sarapan pagi', 'Check-out', 'Labuan Cermin - Danau Dua Rasa', 'Makan siang', 'Transfer ke Bandara/Pelabuhan'] }
    ];

    const includes = [
        'Penginapan 2 malam di ' + cottage.cottage,
        'Makan 3x sehari',
        'Speed boat private selama tour',
        'Alat snorkeling lengkap',
        'Dokumentasi foto & video underwater',
        'Guide lokal berpengalaman',
        'Tiket masuk semua destinasi wisata',
        'Air mineral selama perjalanan'
    ];

    const bookingUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(`Halo, saya tertarik dengan paket ${cottage.name}. Mohon info lebih lanjut.`)}`;

    return (
        <main className="package-detail">
            {/* Hero */}
            <section className="package-hero">
                <div className="package-hero-bg">
                    <img src={cottage.image} alt={cottage.name} />
                    <div className="package-hero-overlay" />
                </div>
                <div className="container">
                    <div className="package-hero-content">
                        <span className="package-type-badge">Private Trip</span>
                        <h1>{cottage.name}</h1>
                        <p>{cottage.description}</p>
                        <div className="package-meta">
                            <span><FiHome /> {cottage.cottage}</span>
                            <span><FiStar /> 3 Hari 2 Malam</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container">
                <div className="package-content-grid">
                    {/* Main Content */}
                    <div className="package-main">
                        {/* Cottage Features */}
                        <section className="content-section">
                            <h2><FiHome /> Fasilitas {cottage.cottage}</h2>
                            <div className="cottage-features">
                                {cottage.features.map((feature, idx) => (
                                    <div key={idx} className="cottage-feature-item">
                                        <FiCheck className="feature-icon" />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Itinerary */}
                        <section className="content-section">
                            <h2><FiStar /> Itinerary Perjalanan</h2>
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
                            <h2><FiCheck /> Fasilitas Termasuk</h2>
                            <div className="includes-grid">
                                {includes.map((item, idx) => (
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
                                {cottage.prices.map((price, idx) => (
                                    <div key={idx} className="price-row">
                                        <span className="price-pax">{price.pax}</span>
                                        <span className="price-amount">{formatPrice(price.price)}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="price-note">* Harga per orang untuk 3H2M, sudah termasuk semua fasilitas</p>

                            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-block">
                                <FaWhatsapp />
                                Booking via WhatsApp
                            </a>

                            <Link to="/reservasi" className="btn btn-secondary btn-block">
                                Form Reservasi Online
                            </Link>

                            <div className="other-packages">
                                <h4>Pilihan Cottage Lainnya</h4>
                                {privateDerawan.filter(c => c.id !== cottage.id).map(otherCottage => (
                                    <Link key={otherCottage.id} to={`/paket/${otherCottage.id}`} className="other-package-link">
                                        <span>{otherCottage.cottage}</span>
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

export default PrivateDerawan;
