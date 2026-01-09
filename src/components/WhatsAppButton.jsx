import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
    const phoneNumber = '6281234567890';
    const message = 'Halo, saya tertarik dengan paket wisata Derawan. Boleh minta info lebih lanjut?';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-button"
            aria-label="Chat via WhatsApp"
        >
            <div className="whatsapp-icon">
                <FaWhatsapp />
            </div>
            <span className="whatsapp-text">Tanya Paket Derawan</span>
        </a>
    );
};

export default WhatsAppButton;
