import { FiStar } from 'react-icons/fi';
import './TestimonialCard.css';

const TestimonialCard = ({ testimonial }) => {
    const renderStars = (rating) => {
        return Array(5).fill(0).map((_, idx) => (
            <FiStar
                key={idx}
                className={`star ${idx < rating ? 'filled' : ''}`}
            />
        ));
    };

    return (
        <div className="testimonial-card">
            <div className="testimonial-header">
                <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="testimonial-avatar"
                    loading="lazy"
                />
                <div className="testimonial-info">
                    <h4 className="testimonial-name">{testimonial.name}</h4>
                    <span className="testimonial-location">{testimonial.location}</span>
                </div>
                <div className="testimonial-rating">
                    {renderStars(testimonial.rating)}
                </div>
            </div>
            <p className="testimonial-text">"{testimonial.text}"</p>
            <div className="testimonial-footer">
                <span className="testimonial-package">{testimonial.package}</span>
                <span className="testimonial-date">{testimonial.date}</span>
            </div>
        </div>
    );
};

export default TestimonialCard;
