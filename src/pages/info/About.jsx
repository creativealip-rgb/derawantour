import { FiAward, FiUsers, FiMapPin, FiHeart, FiCheck } from 'react-icons/fi';
import './InfoPage.css';

const About = () => {
    const stats = [
        { value: '2015', label: 'Berdiri Sejak' },
        { value: '5000+', label: 'Tamu Terlayani' },
        { value: '4.9', label: 'Rating Google' },
        { value: '100%', label: 'Kepuasan Tamu' }
    ];

    const values = [
        { icon: <FiHeart />, title: 'Passion', desc: 'Kami mencintai pekerjaan kami dan berkomitmen memberikan pengalaman terbaik.' },
        { icon: <FiUsers />, title: 'Professional', desc: 'Tim guide dan crew yang terlatih dan bersertifikat.' },
        { icon: <FiAward />, title: 'Quality', desc: 'Standar layanan premium dengan harga yang kompetitif.' },
        { icon: <FiMapPin />, title: 'Local Expert', desc: 'Pengetahuan mendalam tentang setiap sudut Kepulauan Derawan.' }
    ];

    const team = [
        { name: 'Ahmad Rizky', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80' },
        { name: 'Dewi Lestari', role: 'Operations Manager', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80' },
        { name: 'Budi Santoso', role: 'Head Tour Guide', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80' }
    ];

    return (
        <main className="info-page">
            {/* Hero */}
            <section className="info-hero">
                <div className="info-hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1920&q=80"
                        alt="About Us"
                    />
                    <div className="info-hero-overlay" />
                </div>
                <div className="container">
                    <div className="info-hero-content">
                        <span className="info-badge">Tentang Kami</span>
                        <h1>Derawan Tour & Travel</h1>
                        <p>
                            Mitra perjalanan terpercaya untuk menjelajahi keajaiban Kepulauan Derawan
                            sejak 2015.
                        </p>
                    </div>
                </div>
            </section>

            <div className="container">
                {/* Stats */}
                <section className="about-stats">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="about-stat-item">
                            <span className="about-stat-value">{stat.value}</span>
                            <span className="about-stat-label">{stat.label}</span>
                        </div>
                    ))}
                </section>

                {/* Story */}
                <section className="info-section">
                    <div className="about-story">
                        <div className="story-content">
                            <h2>Cerita Kami</h2>
                            <p>
                                Derawan Tour & Travel didirikan pada tahun 2015 oleh sekelompok pecinta alam
                                dan penyelam yang jatuh cinta dengan keindahan Kepulauan Derawan. Bermula
                                dari kecintaan lokal terhadap kekayaan bawah laut, kami berkembang menjadi
                                salah satu travel agent terpercaya di Kalimantan Timur.
                            </p>
                            <p>
                                Dengan pengalaman lebih dari 9 tahun melayani ribuan wisatawan domestik dan
                                mancanegara, kami berkomitmen untuk memberikan pengalaman wisata yang aman,
                                nyaman, dan tak terlupakan.
                            </p>
                            <div className="story-highlights">
                                <div className="story-highlight">
                                    <FiCheck /> Terdaftar resmi di Dinas Pariwisata
                                </div>
                                <div className="story-highlight">
                                    <FiCheck /> Member ASITA Kaltim
                                </div>
                                <div className="story-highlight">
                                    <FiCheck /> Trip Advisor Certificate of Excellence
                                </div>
                            </div>
                        </div>
                        <div className="story-image">
                            <img
                                src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600&q=80"
                                alt="Our Story"
                            />
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="info-section">
                    <div className="section-header">
                        <h2>Nilai-Nilai Kami</h2>
                        <p>Prinsip yang menjadi fondasi setiap layanan yang kami berikan.</p>
                    </div>
                    <div className="values-grid">
                        {values.map((value, idx) => (
                            <div key={idx} className="value-card">
                                <div className="value-icon">{value.icon}</div>
                                <h3>{value.title}</h3>
                                <p>{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Team */}
                <section className="info-section">
                    <div className="section-header">
                        <h2>Tim Kami</h2>
                        <p>Orang-orang di balik setiap perjalanan berkesan Anda.</p>
                    </div>
                    <div className="team-grid">
                        {team.map((member, idx) => (
                            <div key={idx} className="team-card">
                                <div className="team-image">
                                    <img src={member.image} alt={member.name} loading="lazy" />
                                </div>
                                <h3>{member.name}</h3>
                                <p>{member.role}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default About;
