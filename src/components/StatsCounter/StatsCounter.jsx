import { useEffect, useRef, useState } from 'react';
import { useCounter } from '../../hooks/useScrollAnimation';
import { Link } from 'react-router-dom';
import './StatsCounter.css';

const stats = [
    { value: 100, suffix: '+', label: 'Qualified Suppliers', sublabel: 'Globally Trusted Partners' },
    { value: 25, suffix: 'Y', label: 'Years of Experience', sublabel: 'Deep Industry Expertise' },
    { value: 100, suffix: '%', label: 'Quality Delivery', sublabel: 'Consistent Standards' },
    { value: 100, suffix: '%', label: 'On-Time Delivery', sublabel: 'Reliable Operations' },
];

const StatItem = ({ stat, start }) => {
    const count = useCounter(stat.value, 2200, start);
    return (
        <div className="stats__item">
            <div className="stats__number">
                <span className="stats__value">{count}</span>
                <span className="stats__suffix">{stat.suffix}</span>
            </div>
            <div className="stats__label">{stat.label}</div>
            <div className="stats__sublabel">{stat.sublabel}</div>
        </div>
    );
};

const StatsCounter = () => {
    const sectionRef = useRef(null);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStarted(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.3 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="stats section" ref={sectionRef}>
            <div className="stats__bg" aria-hidden="true" />
            <div className="container">
                <div className="text-center" data-aos="fade-up">
                    <span className="section-label">Our Track Record</span>
                    <h2 className="section-title">
                        Precision, <span>Partnerships</span> & Predictability
                    </h2>
                    <p className="section-subtitle" style={{ margin: '0 auto 3rem' }}>
                        Numbers that reflect our commitment to quality, reliability, and long-term client success.
                    </p>
                </div>
                <div className="stats__grid" data-aos="fade-up" data-aos-delay="100">
                    {stats.map((stat, i) => (
                        <StatItem key={i} stat={stat} start={started} />
                    ))}
                </div>
                <div className="stats__cta" data-aos="fade-up" data-aos-delay="200">
                    <Link to="/about" className="btn btn-outline-white">
                        Learn More About Us
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default StatsCounter;
