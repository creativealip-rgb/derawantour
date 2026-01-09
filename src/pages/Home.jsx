import { Link } from 'react-router-dom';
import { FiArrowRight, FiPlay, FiCheck, FiUsers, FiAward, FiMapPin, FiStar } from 'react-icons/fi';
import PackageCard from '../components/PackageCard';
import DestinationCard from '../components/DestinationCard';
import TestimonialCard from '../components/TestimonialCard';
import ServiceCard from '../components/ServiceCard';
import { openTripPackages, privateDerawan, privateMaratua } from '../data/packages';
import { destinations } from '../data/destinations';
import { services } from '../data/services';
import { testimonials } from '../data/testimonials';
import './Home.css';

const Home = () => {
    const stats = [
        { icon: <FiUsers />, value: '5000+', label: 'Happy Travelers' },
        { icon: <FiAward />, value: '9+', label: 'Tahun Pengalaman' },
        { icon: <FiMapPin />, value: '15+', label: 'Destinasi' },
        { icon: <FiStar />, value: '4.9', label: 'Rating Google' }
    ];

    const features = [
        'Paket All-Inclusive tanpa biaya tersembunyi',
        'Guide lokal berpengalaman & bersertifikat',
        'Dokumentasi foto & video underwater',
        'Asuransi perjalanan untuk setiap peserta',
        'Support 24/7 via WhatsApp',
        'Garansi kepuasan atau uang kembali'
    ];

    const allPackages = [...openTripPackages, ...privateDerawan.slice(0, 1)];

    return (
        <main className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1920&q=80"
                        alt="Kepulauan Derawan"
                    />
                    <div className="hero-overlay" />
                </div>
                <div className="container">
                    <div className="hero-content">
                        <span className="hero-badge animate-fade-in">
                            🌴 Maladewa-nya Indonesia
                        </span>
                        <h1 className="hero-title animate-fade-in">
                            Wujudkan Liburan Impian di{' '}
                            <span className="text-gradient">Kepulauan Derawan</span>
                        </h1>
                        <p className="hero-desc animate-fade-in">
                            Dari Open Trip hemat hingga Private Resort mewah, jelajahi keajaiban
                            bawah laut Kalimantan Timur bersama kami. Berenang dengan penyu, ubur-ubur,
                            manta ray, dan whale shark!
                        </p>
                        <div className="hero-actions animate-fade-in">
                            <Link to="/paket/open-trip-3d2n" className="btn btn-primary btn-lg">
                                Lihat Paket Wisata
                                <FiArrowRight />
                            </Link>
                            <button className="btn btn-secondary btn-lg">
                                <FiPlay />
                                Tonton Video
                            </button>
                        </div>
                        <div className="hero-stats">
                            {stats.map((stat, idx) => (
                                <div key={idx} className="stat-item animate-fade-in">
                                    <div className="stat-icon">{stat.icon}</div>
                                    <div className="stat-content">
                                        <span className="stat-value">{stat.value}</span>
                                        <span className="stat-label">{stat.label}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="hero-wave">
                    <svg viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
                        <path d="M0 120V60C240 100 480 20 720 40C960 60 1200 100 1440 60V120H0Z" fill="var(--dark)" />
                    </svg>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="features-content">
                        <div className="features-text">
                            <span className="section-badge">Kenapa Memilih Kami?</span>
                            <h2>Pengalaman Wisata <span className="text-gradient">Tak Terlupakan</span></h2>
                            <p>
                                Kami bukan sekadar travel agent. Kami adalah teman perjalanan yang akan
                                memastikan setiap momen liburan Anda menjadi kenangan indah seumur hidup.
                            </p>
                            <ul className="features-list">
                                {features.map((feature, idx) => (
                                    <li key={idx}>
                                        <FiCheck className="check-icon" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/tentang" className="btn btn-primary">
                                Tentang Kami
                                <FiArrowRight />
                            </Link>
                        </div>
                        <div className="features-image">
                            <img
                                src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800&q=80"
                                alt="Jellyfish Kakaban"
                            />
                            <div className="floating-card card-1">
                                <span className="floating-icon turtle">🐢</span>
                                <span className="floating-text">Penyu Hijau</span>
                            </div>
                            <div className="floating-card card-2">
                                <span className="floating-icon jellyfish">◉</span>
                                <span className="floating-text">Ubur-ubur Jinak</span>
                            </div>
                            <div className="floating-card card-3">
                                <span className="floating-icon shark">🐋</span>
                                <span className="floating-text">Whale Shark</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Packages */}
            <section className="section packages-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Paket Wisata</span>
                        <h2>Pilih Paket <span className="text-gradient">Favorit Anda</span></h2>
                        <p>
                            Berbagai pilihan paket wisata untuk setiap budget dan kebutuhan.
                            Mulai dari open trip hemat hingga private trip eksklusif.
                        </p>
                    </div>
                    <div className="packages-grid">
                        {allPackages.map((pkg) => (
                            <PackageCard key={pkg.id} pkg={pkg} />
                        ))}
                    </div>
                    <div className="section-footer">
                        <Link to="/paket/open-trip-3d2n" className="btn btn-secondary btn-lg">
                            Lihat Semua Paket
                            <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Destinations */}
            <section className="section destinations-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Destinasi</span>
                        <h2>Jelajahi <span className="text-gradient">Surga Tersembunyi</span></h2>
                        <p>
                            Kepulauan Derawan menyimpan keajaiban alam yang menakjubkan.
                            Dari danau ubur-ubur hingga habitat whale shark.
                        </p>
                    </div>
                    <div className="destinations-grid">
                        {destinations.slice(0, 6).map((dest) => (
                            <DestinationCard key={dest.id} destination={dest} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="section services-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Layanan</span>
                        <h2>Layanan <span className="text-gradient">Lengkap</span> untuk Perjalanan Anda</h2>
                        <p>
                            Selain paket wisata, kami juga menyediakan berbagai layanan pendukung
                            untuk memudahkan perjalanan Anda ke Derawan.
                        </p>
                    </div>
                    <div className="services-grid">
                        {services.map((service) => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section testimonials-section">
                <div className="container">
                    <div className="section-header">
                        <span className="section-badge">Testimoni</span>
                        <h2>Apa Kata <span className="text-gradient">Mereka?</span></h2>
                        <p>
                            Dengarkan pengalaman langsung dari ribuan traveler yang sudah menjelajahi
                            Derawan bersama kami.
                        </p>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.slice(0, 3).map((testimonial) => (
                            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="cta-bg">
                    <img
                        src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=80"
                        alt="Maratua"
                    />
                    <div className="cta-overlay" />
                </div>
                <div className="container">
                    <div className="cta-content">
                        <h2>Siap Untuk Petualangan?</h2>
                        <p>
                            Hubungi kami sekarang dan wujudkan liburan impian Anda di Kepulauan Derawan.
                            Tim kami siap membantu 24/7!
                        </p>
                        <div className="cta-actions">
                            <Link to="/reservasi" className="btn btn-accent btn-lg">
                                Booking Sekarang
                                <FiArrowRight />
                            </Link>
                            <a
                                href="https://wa.me/6281234567890"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary btn-lg"
                            >
                                Chat WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
