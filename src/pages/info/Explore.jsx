import { FiMapPin, FiCamera, FiSun, FiDroplet } from 'react-icons/fi';
import { destinations } from '../../data/destinations';
import './InfoPage.css';

const Explore = () => {
    return (
        <main className="info-page">
            {/* Hero */}
            <section className="info-hero">
                <div className="info-hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=1920&q=80"
                        alt="Explore Derawan"
                    />
                    <div className="info-hero-overlay" />
                </div>
                <div className="container">
                    <div className="info-hero-content">
                        <span className="info-badge"><FiMapPin /> Explore</span>
                        <h1>Jelajahi Kepulauan Derawan</h1>
                        <p>
                            Panduan lengkap destinasi wisata di Kepulauan Derawan -
                            dari danau ubur-ubur hingga habitat whale shark.
                        </p>
                    </div>
                </div>
            </section>

            <div className="container">
                {/* Destinations */}
                <section className="info-section">
                    <div className="section-header">
                        <h2>Destinasi Unggulan</h2>
                        <p>Setiap pulau memiliki keunikan dan keajaiban tersendiri yang menanti untuk dijelajahi.</p>
                    </div>
                    <div className="explore-grid">
                        {destinations.map((dest) => (
                            <div key={dest.id} id={dest.id} className="explore-card">
                                <div className="explore-image">
                                    <img src={dest.image} alt={dest.name} loading="lazy" />
                                </div>
                                <div className="explore-content">
                                    <h3>{dest.name}</h3>
                                    <p className="explore-tagline">{dest.tagline}</p>
                                    <p className="explore-desc">{dest.description}</p>
                                    <div className="explore-activities">
                                        {dest.activities.map((activity, idx) => (
                                            <span key={idx} className="activity-tag">{activity}</span>
                                        ))}
                                    </div>
                                    <div className="explore-meta">
                                        <span><FiSun /> {dest.bestTime}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Tips Section */}
                <section className="info-section">
                    <div className="section-header">
                        <h2>Tips Perjalanan</h2>
                        <p>Beberapa tips penting untuk memaksimalkan pengalaman wisata Anda.</p>
                    </div>
                    <div className="tips-grid">
                        <div className="tip-card">
                            <div className="tip-icon"><FiSun /></div>
                            <h3>Waktu Terbaik Berkunjung</h3>
                            <p>April hingga Oktober adalah musim terbaik dengan cuaca cerah dan laut tenang. Hindari November-Maret karena curah hujan tinggi.</p>
                        </div>
                        <div className="tip-card">
                            <div className="tip-icon"><FiCamera /></div>
                            <h3>Persiapan Dokumentasi</h3>
                            <p>Bawa kamera underwater atau sewa dari kami. Jangan lupa power bank karena spot foto sangat banyak!</p>
                        </div>
                        <div className="tip-card">
                            <div className="tip-icon"><FiDroplet /></div>
                            <h3>Peralatan Snorkeling</h3>
                            <p>Semua paket sudah termasuk alat snorkeling. Namun jika Anda lebih nyaman dengan peralatan sendiri, silakan bawa.</p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Explore;
