import { Link } from 'react-router-dom';
import { FiBookOpen, FiArrowRight } from 'react-icons/fi';
import './InfoPage.css';

const Story = () => {
    const blogPosts = [
        {
            id: 1,
            title: 'Pengalaman Berenang dengan Whale Shark di Derawan',
            excerpt: 'Kisah tak terlupakan saat bertemu hiu paus raksasa di perairan Maratua. Momen yang akan selalu terkenang seumur hidup.',
            image: 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=600&q=80',
            date: 'Desember 2024',
            category: 'Adventure'
        },
        {
            id: 2,
            title: 'Tips Fotografer: Mendapat Shot Terbaik di Kakaban',
            excerpt: 'Panduan lengkap untuk mendapatkan foto underwater terbaik di Danau Ubur-ubur Kakaban. Setting kamera dan timing yang tepat.',
            image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600&q=80',
            date: 'November 2024',
            category: 'Tips'
        },
        {
            id: 3,
            title: 'Honeymoon di Maratua Paradise Resort',
            excerpt: 'Review lengkap pengalaman honeymoon di resort mewah Maratua. Fasilitas, makanan, dan aktivitas romantis yang tersedia.',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
            date: 'Oktober 2024',
            category: 'Review'
        },
        {
            id: 4,
            title: 'Petualangan Keluarga: Derawan bersama Anak-Anak',
            excerpt: 'Cerita perjalanan keluarga dengan dua anak kecil ke Derawan. Tips dan persiapan untuk liburan keluarga yang menyenangkan.',
            image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80',
            date: 'September 2024',
            category: 'Family'
        },
        {
            id: 5,
            title: 'Menyelam di Maratua: Surga Underwater',
            excerpt: 'Spot diving terbaik di Maratua untuk pemula hingga advanced diver. Visibility, marine life, dan tips keselamatan.',
            image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=600&q=80',
            date: 'Agustus 2024',
            category: 'Diving'
        },
        {
            id: 6,
            title: 'Kuliner Lokal Berau yang Wajib Dicoba',
            excerpt: 'Eksplorasi makanan khas Berau dan Derawan. Dari seafood segar hingga sambal khas yang menggugah selera.',
            image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=600&q=80',
            date: 'Juli 2024',
            category: 'Culinary'
        }
    ];

    return (
        <main className="info-page">
            {/* Hero */}
            <section className="info-hero">
                <div className="info-hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80"
                        alt="Story"
                    />
                    <div className="info-hero-overlay" />
                </div>
                <div className="container">
                    <div className="info-hero-content">
                        <span className="info-badge"><FiBookOpen /> Story</span>
                        <h1>Cerita & Blog</h1>
                        <p>
                            Kumpulan cerita perjalanan, tips wisata, dan pengalaman tak terlupakan
                            dari para traveler yang sudah menjelajahi Derawan.
                        </p>
                    </div>
                </div>
            </section>

            <div className="container">
                {/* Blog Posts */}
                <section className="info-section">
                    <div className="blog-grid">
                        {blogPosts.map((post) => (
                            <article key={post.id} className="blog-card">
                                <div className="blog-image">
                                    <img src={post.image} alt={post.title} loading="lazy" />
                                </div>
                                <div className="blog-content">
                                    <span className="blog-date">{post.date} • {post.category}</span>
                                    <h3>{post.title}</h3>
                                    <p>{post.excerpt}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className="service-cta">
                    <div className="cta-card">
                        <h3>Punya Cerita untuk Dibagikan?</h3>
                        <p>Bagikan pengalaman wisata Anda dan dapatkan diskon untuk perjalanan berikutnya!</p>
                        <div className="cta-actions">
                            <a
                                href="mailto:story@derawantour.com"
                                className="btn btn-primary"
                            >
                                Kirim Ceritamu <FiArrowRight />
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Story;
