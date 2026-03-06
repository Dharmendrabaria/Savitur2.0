import { useEffect } from 'react';
import { motion } from 'framer-motion';
import PageHero from '../../components/PageHero/PageHero';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import servicesData from '../../data/services.json';
import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <motion.main
            initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="services-page"
        >
            <PageHero
                title="Our Services"
                breadcrumb={{ current: 'Services' }}
            />

            <section className="section bg-secondary">
                <div className="container">
                    <div className="text-center" data-aos="fade-up">
                        <span className="section-label">Comprehensive Consultancy</span>
                        <h2 className="section-title">
                            End-to-End Pharmaceutical <span>Support Solutions</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: '0 auto 3rem' }}>
                            We orchestrate the entire value chain—from identifying the right raw materials to ensuring regulatory compliance and commercial scale-up.
                        </p>
                    </div>

                    <div className="services-grid">
                        {servicesData.map((service, i) => (
                            <ServiceCard key={service.id} service={service} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="services-cta section">
                <div className="container">
                    <div className="services-cta__inner" data-aos="zoom-in">
                        <h2>Need a tailored solution?</h2>
                        <p>Our experts are ready to audit your requirements and propose an optimized strategy.</p>
                        <div className="services-cta__actions">
                            <Link to="/contact" className="btn btn-primary btn-lg">Schedule a Consultation</Link>
                            <a href="tel:+917043112818" className="btn btn-secondary btn-lg">Call Us Now</a>
                        </div>
                    </div>
                </div>
            </section>
        </motion.main>
    );
};

export default Services;
