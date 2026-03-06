import './ProcessTimeline.css';
import { FiCheckCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const steps = [
    {
        number: '01',
        title: 'Receive Sample Lab',
        description: 'Client submits inquiry and sample requirements. We conduct thorough feasibility and supplier matching.',
        icon: '🧪',
        tag: 'Initial Stage',
    },
    {
        number: '02',
        title: 'Intermediate Lab',
        description: 'Laboratory-scale qualification, documentation review, and regulatory compliance assessment.',
        icon: '📋',
        tag: 'Analysis Lab',
    },
    {
        number: '03',
        title: 'Approval Scale',
        description: 'Regulatory documentation, COA/CoC verification, and multi-source qualification for risk mitigation.',
        icon: '✅',
        tag: 'Approval Stage',
    },
    {
        number: '04',
        title: 'Commercial Scale',
        description: 'Full-scale commercial supply with ongoing quality monitoring, logistics support, and supply chain management.',
        icon: '🏭',
        tag: 'Seamless Delivery',
    },
];

const ProcessTimeline = () => {
    return (
        <section className="process section">
            <div className="container">
                <div className="process__header" data-aos="fade-up">
                    <span className="section-label">Our Process</span>
                    <h2 className="section-title">
                        From Sample to <span>Commercial Scale</span> —
                        <br />Seamless at Every Stage
                    </h2>
                    <p className="section-subtitle">
                        Our proven 4-step process ensures regulatory compliance, quality assurance, and reliable delivery from day one.
                    </p>
                </div>

                <div className="process__timeline">
                    {steps.map((step, i) => (
                        <div
                            key={i}
                            className="process__step"
                            data-aos="fade-up"
                            data-aos-delay={i * 100}
                        >
                            {/* Connector line */}
                            {i < steps.length - 1 && <div className="process__connector" />}

                            <div className="process__step-card">
                                <div className="process__step-header">
                                    <span className="process__step-number">{step.number}</span>
                                    <span className="process__step-icon">{step.icon}</span>
                                </div>
                                <div className="process__step-tag">{step.tag}</div>
                                <h3 className="process__step-title">{step.title}</h3>
                                <p className="process__step-desc">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="process__checklist" data-aos="fade-up">
                    <div className="process__check-items">
                        {['Receive Estimation Sheet from Client', 'Arrange Samples Lab', 'Commercial Scale'].map((item, i) => (
                            <div key={i} className="process__check-item">
                                <FiCheckCircle className="process__check-icon" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                    <Link to="/contact" className="btn btn-primary">
                        Start Your Journey →
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProcessTimeline;
