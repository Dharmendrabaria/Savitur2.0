import { FaFlask, FaFileAlt, FaCogs, FaShieldAlt, FaMicroscope, FaGlobe } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './ServiceCard.css';

const iconMap = {
    FaFlask: FaFlask,
    FaFileAlt: FaFileAlt,
    FaCogs: FaCogs,
    FaShieldAlt: FaShieldAlt,
    FaMicroscope: FaMicroscope,
    FaGlobe: FaGlobe,
};

const ServiceCard = ({ service, index }) => {
    const IconComponent = iconMap[service.icon] || FaFlask;

    return (
        <div className="service-card" data-aos="fade-up" data-aos-delay={index * 80}>
            <div className="service-card__icon-wrapper">
                <IconComponent className="service-card__icon" />
            </div>
            <h3 className="service-card__title">{service.title}</h3>
            <p className="service-card__desc">{service.description}</p>
            <ul className="service-card__features">
                {service.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                ))}
            </ul>
            <Link to="/contact" className="service-card__cta">
                Learn More →
            </Link>
        </div>
    );
};

export default ServiceCard;
