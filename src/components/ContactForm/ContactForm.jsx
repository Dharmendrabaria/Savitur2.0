import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { FiSend, FiCheck, FiAlertCircle, FiUser, FiMail, FiPhone, FiMessageSquare } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import './ContactForm.css';

const ContactForm = () => {
    const [status, setStatus] = useState(null); // 'success' | 'error' | null
    const [submitting, setSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        setSubmitting(true);
        setStatus(null);
        try {
            // Using Web3Forms for direct email sending
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: "YOUR_ACCESS_KEY_HERE", // Replaced conditionally below or user can add their key
                    name: `${data.firstName} ${data.lastName}`,
                    email: data.email,
                    phone: data.phone,
                    message: data.message,
                    subject: `New Inquiry from ${data.firstName} via Savitur Website`,
                    from_name: "Savitur Website Portal"
                }),
            });

            const result = await response.json();

            if (result.success) {
                setStatus('success');
                reset();
            } else {
                console.error("Form submission error:", result);
                setStatus('error');
            }
        } catch (error) {
            console.error("Network error:", error);
            setStatus('error');
        } finally {
            setSubmitting(false);
            setTimeout(() => setStatus(null), 5000);
        }
    };

    return (
        <div className="contact-form">
            <div className="contact-form__header">
                <span className="section-label">Contact Us</span>
                <h2 className="contact-form__title">Get In Touch</h2>
            </div>

            {status === 'success' && (
                <div className="contact-form__alert contact-form__alert--success">
                    <FiCheck /> Your message has been sent successfully! We'll get back to you soon.
                </div>
            )}
            {status === 'error' && (
                <div className="contact-form__alert contact-form__alert--error">
                    <FiAlertCircle /> Something went wrong. Please try again or email us directly.
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="contact-form__form">
                <div className="contact-form__row">
                    {/* First Name */}
                    <div className="contact-form__field">
                        <label htmlFor="firstName">First Name*</label>
                        <div className="contact-form__input-wrapper">
                            <FiUser className="contact-form__input-icon" />
                            <input
                                id="firstName"
                                type="text"
                                placeholder="Enter first name"
                                className={errors.firstName ? 'error' : ''}
                                {...register('firstName', { required: 'First name is required', minLength: { value: 2, message: 'Min 2 characters' } })}
                            />
                        </div>
                        {errors.firstName && <span className="contact-form__error">{errors.firstName.message}</span>}
                    </div>

                    {/* Last Name */}
                    <div className="contact-form__field">
                        <label htmlFor="lastName">Last Name*</label>
                        <div className="contact-form__input-wrapper">
                            <FiUser className="contact-form__input-icon" />
                            <input
                                id="lastName"
                                type="text"
                                placeholder="Enter last name"
                                className={errors.lastName ? 'error' : ''}
                                {...register('lastName', { required: 'Last name is required' })}
                            />
                        </div>
                        {errors.lastName && <span className="contact-form__error">{errors.lastName.message}</span>}
                    </div>
                </div>

                <div className="contact-form__row">
                    {/* Email */}
                    <div className="contact-form__field">
                        <label htmlFor="email">Email*</label>
                        <div className="contact-form__input-wrapper">
                            <FiMail className="contact-form__input-icon" />
                            <input
                                id="email"
                                type="email"
                                placeholder="Enter email address"
                                className={errors.email ? 'error' : ''}
                                {...register('email', {
                                    required: 'Email is required',
                                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' }
                                })}
                            />
                        </div>
                        {errors.email && <span className="contact-form__error">{errors.email.message}</span>}
                    </div>

                    {/* Phone */}
                    <div className="contact-form__field">
                        <label htmlFor="phone">Phone/Contact Number*</label>
                        <div className="contact-form__input-wrapper">
                            <FiPhone className="contact-form__input-icon" />
                            <input
                                id="phone"
                                type="tel"
                                placeholder="+91"
                                className={errors.phone ? 'error' : ''}
                                {...register('phone', {
                                    required: 'Phone number is required',
                                    pattern: { value: /^[+]?[\d\s\-()]{7,15}$/, message: 'Invalid phone number' }
                                })}
                            />
                        </div>
                        {errors.phone && <span className="contact-form__error">{errors.phone.message}</span>}
                    </div>
                </div>

                {/* Message */}
                <div className="contact-form__field">
                    <label htmlFor="message">Message/Query/Inquiry*</label>
                    <div className="contact-form__input-wrapper contact-form__textarea-wrapper">
                        <FiMessageSquare className="contact-form__input-icon contact-form__input-icon--textarea" />
                        <textarea
                            id="message"
                            rows={5}
                            placeholder="Enter your message"
                            className={errors.message ? 'error' : ''}
                            {...register('message', { required: 'Please enter your message', minLength: { value: 10, message: 'Please provide more detail (min 10 chars)' } })}
                        />
                    </div>
                    {errors.message && <span className="contact-form__error">{errors.message.message}</span>}
                </div>

                <div className="contact-form__actions">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="btn btn-primary btn-lg contact-form__submit"
                    >
                        {submitting ? (
                            <>
                                <span className="contact-form__spinner" /> Sending...
                            </>
                        ) : (
                            <>
                                <FiSend /> Send Message
                            </>
                        )}
                    </button>

                    <div className="contact-form__divider">
                        <span>OR CONNECT DIRECTLY</span>
                    </div>

                    <div className="contact-form__speed-dial">
                        <a
                            href="https://wa.me/917043112818"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="speed-dial__btn speed-dial__btn--whatsapp"
                            title="Chat on WhatsApp"
                        >
                            <FaWhatsapp />
                        </a>
                        <a
                            href="tel:+917043112818"
                            className="speed-dial__btn speed-dial__btn--call"
                            title="Call Now"
                        >
                            <FiPhone />
                        </a>
                        <a
                            href="sms:+917043112818"
                            className="speed-dial__btn speed-dial__btn--sms"
                            title="Send SMS"
                        >
                            <FiMessageSquare />
                        </a>
                        <a
                            href="mailto:info@saviturlifescience.com"
                            className="speed-dial__btn speed-dial__btn--email"
                            title="Email Us"
                        >
                            <FiMail />
                        </a>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
