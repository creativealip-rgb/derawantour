import { FiMapPin, FiNavigation, FiClock, FiDollarSign } from 'react-icons/fi';
import { FaPlane } from 'react-icons/fa';
import './InfoPage.css';

const Transportation = () => {
    const routes = [
        {
            id: 'berau',
            name: 'Via Berau',
            airport: 'Bandara Kalimarau (BEJ)',
            icon: <FaPlane />,
            steps: [
                { title: 'Penerbangan ke Berau', desc: 'Dari Jakarta/Surabaya/Balikpapan ke Bandara Kalimarau' },
                { title: 'Transfer ke Tanjung Batu', desc: 'Mobil dari bandara ke pelabuhan (±2-3 jam)' },
                { title: 'Speed Boat ke Derawan', desc: 'Dari Tanjung Batu ke Pulau Derawan (±30-45 menit)' }
            ],
            summary: {
                time: '5-6 jam total',
                cost: 'Rp 550.000 - 700.000'
            }
        },
        {
            id: 'tarakan',
            name: 'Via Tarakan',
            airport: 'Bandara Juwata (TRK)',
            icon: <FaPlane />,
            steps: [
                { title: 'Penerbangan ke Tarakan', desc: 'Dari Jakarta/Surabaya/Balikpapan ke Bandara Juwata' },
                { title: 'Speed Boat ke Derawan', desc: 'Langsung dari Tarakan ke Pulau Derawan (±2-3 jam)' }
            ],
            summary: {
                time: '3-4 jam total',
                cost: 'Rp 400.000 - 500.000'
            }
        }
    ];

    return (
        <main className="info-page">
            {/* Hero */}
            <section className="info-hero">
                <div className="info-hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1920&q=80"
                        alt="Transportation"
                    />
                    <div className="info-hero-overlay" />
                </div>
                <div className="container">
                    <div className="info-hero-content">
                        <span className="info-badge"><FiNavigation /> Rute</span>
                        <h1>Rute Transportasi</h1>
                        <p>
                            Panduan lengkap cara menuju Kepulauan Derawan dari berbagai kota di Indonesia.
                        </p>
                    </div>
                </div>
            </section>

            <div className="container">
                {/* Routes */}
                <section className="info-section">
                    <div className="section-header">
                        <h2>Pilihan Rute</h2>
                        <p>Ada dua jalur utama untuk mencapai Kepulauan Derawan.</p>
                    </div>
                    <div className="routes-grid">
                        {routes.map((route) => (
                            <div key={route.id} className="route-card">
                                <div className="route-header">
                                    <div className="route-icon">{route.icon}</div>
                                    <div>
                                        <h3>{route.name}</h3>
                                        <p>{route.airport}</p>
                                    </div>
                                </div>
                                <div className="route-steps">
                                    {route.steps.map((step, idx) => (
                                        <div key={idx} className="route-step">
                                            <span className="step-number">{idx + 1}</span>
                                            <div className="step-content">
                                                <h4>{step.title}</h4>
                                                <p>{step.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="route-summary">
                                    <div className="route-summary-item">
                                        <span><FiClock /> Estimasi Waktu</span>
                                        <span className="route-summary-value">{route.summary.time}</span>
                                    </div>
                                    <div className="route-summary-item">
                                        <span><FiDollarSign /> Estimasi Biaya</span>
                                        <span className="route-summary-value">{route.summary.cost}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Map */}
                <section className="info-section map-section">
                    <div className="section-header">
                        <h2>Lokasi Meeting Point</h2>
                        <p>Titik kumpul untuk penjemputan dan keberangkatan.</p>
                    </div>
                    <div className="map-container">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127505.55791746548!2d118.32977745!3d2.1580359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3209b7c0ce4fd5f9%3A0x4030bfbca7d2bf0!2sDerawan%20Island!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Derawan Map"
                        />
                    </div>
                </section>

                {/* Tips */}
                <section className="info-section">
                    <div className="schedule-notes">
                        <h4>Tips Transportasi:</h4>
                        <ul>
                            <li>Booking tiket pesawat jauh-jauh hari, terutama saat high season (Juni-Agustus)</li>
                            <li>Konfirmasi jadwal speed boat ke kami sebelum booking pesawat</li>
                            <li>Siapkan obat mabuk laut jika Anda sensitif terhadap gelombang</li>
                            <li>Bawa tas ransel daripada koper untuk memudahkan mobilitas di boat</li>
                        </ul>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Transportation;
