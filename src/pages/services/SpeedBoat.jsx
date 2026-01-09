import { Link } from 'react-router-dom';
import { FiAnchor, FiUsers, FiClock, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { speedBoats, regulerBoatSchedule } from '../../data/services';
import './ServicePage.css';

const SpeedBoat = ({ reguler = false }) => {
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
                        src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&q=80"
                        alt="Speed Boat"
                    />
                    <div className="service-hero-overlay" />
                </div>
                <div className="container">
                    <div className="service-hero-content">
                        <span className="service-badge"><FiAnchor /> Layanan Transportasi</span>
                        <h1>{reguler ? 'Reguler Speed Boat' : 'Sewa Speed Boat'}</h1>
                        <p>
                            {reguler
                                ? 'Jadwal boat reguler dari Tanjung Batu ke Pulau Derawan dan sebaliknya.'
                                : 'Speed boat private untuk island hopping dengan berbagai pilihan kapasitas mesin.'
                            }
                        </p>
                    </div>
                </div>
            </section>

            <div className="container">
                {reguler ? (
                    /* Reguler Boat Schedule */
                    <section className="service-section">
                        <h2>Jadwal Boat Reguler</h2>
                        <p className="section-desc">
                            Jadwal keberangkatan boat reguler yang tersedia setiap hari.
                        </p>
                        <div className="schedule-table-wrapper">
                            <table className="schedule-table">
                                <thead>
                                    <tr>
                                        <th>Jam Berangkat</th>
                                        <th>Dari</th>
                                        <th>Tujuan</th>
                                        <th>Harga</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {regulerBoatSchedule.map((schedule, idx) => (
                                        <tr key={idx}>
                                            <td><FiClock /> {schedule.departure}</td>
                                            <td>{schedule.from}</td>
                                            <td>{schedule.to}</td>
                                            <td className="price">{formatPrice(schedule.price)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="schedule-notes">
                            <h4>Catatan Penting:</h4>
                            <ul>
                                <li>Jadwal dapat berubah tergantung cuaca dan kondisi laut</li>
                                <li>Disarankan untuk datang 30 menit sebelum keberangkatan</li>
                                <li>Kapasitas terbatas, booking di muka sangat disarankan</li>
                            </ul>
                        </div>
                    </section>
                ) : (
                    /* Private Speed Boat */
                    <section className="service-section">
                        <h2>Pilihan Speed Boat</h2>
                        <p className="section-desc">
                            Berbagai pilihan speed boat dengan kapasitas berbeda untuk kebutuhan perjalanan Anda.
                        </p>
                        <div className="boats-grid">
                            {speedBoats.map((boat) => (
                                <div key={boat.id} className="boat-card">
                                    <div className="boat-header">
                                        <FiAnchor className="boat-icon" />
                                        <h3>{boat.name}</h3>
                                    </div>
                                    <div className="boat-specs">
                                        <div className="spec-item">
                                            <FiUsers /> <span>{boat.capacity}</span>
                                        </div>
                                        <div className="spec-item">
                                            <span className="spec-label">Mesin:</span> <span>{boat.engine}</span>
                                        </div>
                                    </div>
                                    <div className="boat-coverage">
                                        <h4>Area Cover:</h4>
                                        <div className="coverage-tags">
                                            {boat.coverage.map((area, idx) => (
                                                <span key={idx} className="coverage-tag">{area}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="boat-price">
                                        <span className="price-value">{formatPrice(boat.price)}</span>
                                        <span className="price-unit">/{boat.priceUnit}</span>
                                    </div>
                                    <a
                                        href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Halo, saya ingin sewa ${boat.name}. Mohon info ketersediaan.`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary btn-block"
                                    >
                                        <FaWhatsapp /> Tanya Ketersediaan
                                    </a>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* CTA */}
                <section className="service-cta">
                    <div className="cta-card">
                        <h3>Butuh Bantuan Memilih?</h3>
                        <p>Tim kami siap membantu Anda memilih speed boat yang sesuai dengan kebutuhan perjalanan.</p>
                        <div className="cta-actions">
                            <a
                                href="https://wa.me/6281234567890"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-accent"
                            >
                                <FaWhatsapp /> Chat WhatsApp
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

export default SpeedBoat;
