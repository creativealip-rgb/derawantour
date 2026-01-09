import { Link } from 'react-router-dom';
import { FiTruck, FiUsers, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { carRentals } from '../../data/services';
import './ServicePage.css';

const CarRental = () => {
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
                        src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1920&q=80"
                        alt="Car Rental"
                    />
                    <div className="service-hero-overlay" />
                </div>
                <div className="container">
                    <div className="service-hero-content">
                        <span className="service-badge"><FiTruck /> Layanan Transportasi</span>
                        <h1>Sewa Mobil</h1>
                        <p>
                            Layanan penjemputan dan transfer dari Bandara Berau/Tarakan ke Pelabuhan Tanjung Batu
                            atau sebaliknya dengan armada terpercaya.
                        </p>
                    </div>
                </div>
            </section>

            <div className="container">
                {/* Cars List */}
                <section className="service-section">
                    <h2>Pilihan Kendaraan</h2>
                    <p className="section-desc">
                        Berbagai pilihan mobil dengan kondisi prima dan sopir berpengalaman.
                    </p>
                    <div className="cars-grid">
                        {carRentals.map((car) => (
                            <div key={car.id} className="car-card">
                                <div className="car-icon">
                                    <FiTruck />
                                </div>
                                <h3>{car.name}</h3>
                                <p className="car-capacity">
                                    <FiUsers /> {car.capacity}
                                </p>
                                <p className="car-route">
                                    <FiMapPin /> {car.route}
                                </p>
                                <div className="car-price">
                                    <span className="price-value">{formatPrice(car.price)}</span>
                                </div>
                                <a
                                    href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Halo, saya ingin sewa ${car.name} untuk rute ${car.route}. Mohon info ketersediaan.`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary btn-block"
                                >
                                    <FaWhatsapp /> Booking
                                </a>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Info Section */}
                <section className="service-section">
                    <div className="schedule-notes">
                        <h4>Informasi Penting:</h4>
                        <ul>
                            <li>Estimasi waktu tempuh Bandara Berau - Tanjung Batu: ±2-3 jam</li>
                            <li>Sudah termasuk BBM dan sopir</li>
                            <li>Penjemputan bisa disesuaikan dengan jadwal penerbangan</li>
                            <li>Pembayaran bisa dilakukan saat tiba di lokasi</li>
                        </ul>
                    </div>
                </section>

                {/* CTA */}
                <section className="service-cta">
                    <div className="cta-card">
                        <h3>Butuh Paket Lengkap?</h3>
                        <p>Kami juga menyediakan paket wisata lengkap termasuk transportasi darat dan laut.</p>
                        <div className="cta-actions">
                            <Link to="/paket/open-trip-3d2n" className="btn btn-primary">
                                Lihat Paket Wisata <FiArrowRight />
                            </Link>
                            <a
                                href="https://wa.me/6281234567890"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary"
                            >
                                <FaWhatsapp /> Chat WhatsApp
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default CarRental;
