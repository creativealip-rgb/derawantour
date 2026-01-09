import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { openTripPackages, privateDerawan, privateMaratua } from '../../data/packages';
import './InfoPage.css';

const Reservation = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        package: '',
        date: '',
        participants: '',
        message: ''
    });

    const allPackages = [
        ...openTripPackages.map(p => ({ id: p.id, name: p.name })),
        ...privateDerawan.map(p => ({ id: p.id, name: p.name })),
        ...privateMaratua.map(p => ({ id: p.id, name: p.name }))
    ];

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const message = `Halo, saya ingin melakukan reservasi:
    
Nama: ${formData.name}
Email: ${formData.email}
No. HP: ${formData.phone}
Paket: ${formData.package}
Tanggal: ${formData.date}
Jumlah Peserta: ${formData.participants}
Pesan: ${formData.message}`;

        window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <main className="info-page">
            {/* Hero */}
            <section className="info-hero">
                <div className="info-hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=80"
                        alt="Reservation"
                    />
                    <div className="info-hero-overlay" />
                </div>
                <div className="container">
                    <div className="info-hero-content">
                        <span className="info-badge"><FiSend /> Reservasi</span>
                        <h1>Booking Perjalanan Anda</h1>
                        <p>
                            Isi formulir di bawah untuk melakukan reservasi atau hubungi kami langsung via WhatsApp.
                        </p>
                    </div>
                </div>
            </section>

            <div className="container">
                {/* Reservation Form */}
                <section className="info-section reservation-form-section">
                    <form className="reservation-form" onSubmit={handleSubmit}>
                        <div className="form-grid">
                            <div className="form-group">
                                <label htmlFor="name">Nama Lengkap *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Masukkan nama lengkap"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="phone">No. WhatsApp *</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="08123456789"
                                    required
                                />
                            </div>
                            <div className="form-group full-width">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="email@example.com"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="package">Pilih Paket *</label>
                                <select
                                    id="package"
                                    name="package"
                                    value={formData.package}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Pilih paket wisata</option>
                                    <optgroup label="Open Trip">
                                        {openTripPackages.map(p => (
                                            <option key={p.id} value={p.name}>{p.name}</option>
                                        ))}
                                    </optgroup>
                                    <optgroup label="Private Derawan">
                                        {privateDerawan.map(p => (
                                            <option key={p.id} value={p.name}>{p.name}</option>
                                        ))}
                                    </optgroup>
                                    <optgroup label="Private Maratua">
                                        {privateMaratua.map(p => (
                                            <option key={p.id} value={p.name}>{p.name}</option>
                                        ))}
                                    </optgroup>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="participants">Jumlah Peserta *</label>
                                <select
                                    id="participants"
                                    name="participants"
                                    value={formData.participants}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Pilih jumlah</option>
                                    <option value="1">1 orang</option>
                                    <option value="2">2 orang</option>
                                    <option value="3-4">3-4 orang</option>
                                    <option value="5-6">5-6 orang</option>
                                    <option value="7-10">7-10 orang</option>
                                    <option value="10+">Lebih dari 10 orang</option>
                                </select>
                            </div>
                            <div className="form-group full-width">
                                <label htmlFor="date">Tanggal Keberangkatan *</label>
                                <input
                                    type="date"
                                    id="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group full-width">
                                <label htmlFor="message">Pesan / Pertanyaan</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tulis pesan atau pertanyaan Anda di sini..."
                                    rows="4"
                                />
                            </div>
                        </div>
                        <div className="form-submit">
                            <button type="submit" className="btn btn-accent btn-lg">
                                <FaWhatsapp /> Kirim via WhatsApp
                            </button>
                        </div>
                    </form>
                </section>

                {/* Contact Info */}
                <div className="contact-info-grid">
                    <div className="contact-card">
                        <div className="contact-icon"><FaWhatsapp /></div>
                        <h3>WhatsApp</h3>
                        <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                            +62 812-3456-7890
                        </a>
                    </div>
                    <div className="contact-card">
                        <div className="contact-icon"><FiMail /></div>
                        <h3>Email</h3>
                        <a href="mailto:info@derawantour.com">info@derawantour.com</a>
                    </div>
                    <div className="contact-card">
                        <div className="contact-icon"><FiMapPin /></div>
                        <h3>Kantor</h3>
                        <p>Jl. Pulau Derawan No. 123, Tanjung Redeb, Berau</p>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Reservation;
