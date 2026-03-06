import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import PageHero from '../../components/PageHero/PageHero';
import ContactForm from '../../components/ContactForm/ContactForm';
import './Contact.css';

const Contact = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <motion.main
            initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="contact-page"
        >
            <PageHero
                title="Contact Us"
                breadcrumb={{ current: 'Contact Us' }}
            />

            <section className="section bg-secondary">
                <div className="container">
                    <div className="contact-layout">

                        {/* Info Panel */}
                        <div className="contact-info" data-aos="fade-right">
                            <span className="section-label">Contact Us</span>
                            <h2 className="section-title">
                                Have Questions?<br /><span>We're Ready to Help.</span>
                            </h2>
                            <p className="contact-info__desc">
                                Whether you're looking for API sourcing, regulatory guidance, or technical consultation, our experts are here to assist you.
                            </p>

                            <div className="contact-info__list">
                                <div className="contact-info__item">
                                    <div className="contact-info__icon">
                                        <FiMail />
                                    </div>
                                    <div>
                                        <strong>Email</strong>
                                        <a href="mailto:info@saviturlifescience.com">info@saviturlifescience.com</a>
                                    </div>
                                </div>

                                <div className="contact-info__item">
                                    <div className="contact-info__icon">
                                        <FiPhone />
                                    </div>
                                    <div>
                                        <strong>Contact</strong>
                                        <a href="tel:+917043112818">+91 70431 12818</a>
                                    </div>
                                </div>

                                <div className="contact-info__item">
                                    <div className="contact-info__icon">
                                        <FiMapPin />
                                    </div>
                                    <div>
                                        <strong>Address</strong>
                                        <address>Sr No. 97, Plot No. 1, Taluka: Jashnsar,<br />Behind Shauq Multiflex Pvt. Ltd.,<br />Village: Janesk, Paddhari,<br />Rajkot, Gujarat, India – 363110.</address>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="contact-form-wrapper" data-aos="fade-left">
                            <ContactForm />
                        </div>

                    </div>
                </div>
            </section>

            {/* Embedded Map */}
            <section className="contact-map" data-aos="fade-up">
                {/* Placeholder for map iframe if needed, currently styled as a decorative banner */}
                <div className="contact-map__placeholder">
                    <div className="container text-center">
                        <h3>Global Reach, Local Support</h3>
                        <p>Serving pharmaceutical partners across 100+ countries</p>
                    </div>
                </div>
            </section>

        </motion.main>
    );
};

export default Contact;
