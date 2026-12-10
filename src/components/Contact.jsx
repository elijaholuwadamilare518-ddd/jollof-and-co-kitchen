import "../assets/css/Contact.css";

import { useState } from "react";
import {
    Phone,
    MessageCircle,
    MapPin,
    Mail,
    Clock,
    Send
} from "lucide-react";



// BUSINESS CONTACT DETAILS
const businessPhone = "+2347089855165";

// Replace with your own WhatsApp test number.
// International format: no +, spaces or leading zero.
const whatsappNumber = "2347089855165";

// Replace with your Formspree form ID.
const formEndpoint = "https://formspree.io/f/mwlbvzqe";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("");

        if (!formData.email.trim() && !formData.phone.trim()) {
            setStatus("Please provide an email address or phone number.");
            return;
        }

        try {
            const response = await fetch(formEndpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus("success");
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    message: ""
                });
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    return (
        <main className="contact-page">

            {/* CONTACT HERO */}
            <section className="contact-hero">
                <span className="contact-tag">GET IN TOUCH</span>

                <h1>
                    We'd Love to <span>Hear From You!</span>
                </h1>

                <p>
                    Have a question, an enquiry or simply craving
                    something delicious? We're just a message away.
                </p>
            </section>

            {/* CONTACT INFORMATION */}
            <section className="contact-info-section">

                <div className="contact-heading">
                    <span className="contact-tag">CONTACT INFORMATION</span>
                    <h2>Let's Connect</h2>
                    <p>
                        Reach out to us through any of the channels below.
                    </p>
                </div>

                <div className="contact-info-grid">

                    <div className="contact-info-card">
                        <div className="contact-icon">
                            <Phone size={25} />
                        </div>
                        <h3>Call Us</h3>
                        <p>Talk to us directly.</p>
                        <a href="tel:+2348012345678">
                            {businessPhone}
                        </a>
                    </div>

                    <div className="contact-info-card">
                        <div className="contact-icon">
                            <MessageCircle size={25} />
                        </div>
                        <h3>WhatsApp</h3>
                        <p>Chat with us or make an enquiry.</p>
                        <a
                            href={`https://wa.me/${whatsappNumber}?text=Hello%20Jollof%20%26%20Co.%20Kitchen!`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Chat with Us
                        </a>
                    </div>

                    <div className="contact-info-card">
                        <div className="contact-icon">
                            <MapPin size={25} />
                        </div>
                        <h3>Our Location</h3>
                        <p>Come visit our kitchen.</p>
                        <span>
                            Plot 14, Sunrise Avenue,
                            Lekki, Lagos.
                        </span>
                    </div>

                    <div className="contact-info-card">
                        <div className="contact-icon">
                            <Clock size={25} />
                        </div>
                        <h3>Opening Hours</h3>
                        <p>We're ready to serve you.</p>
                        <span>
                            Mon - Sat: 10 AM - 9 PM
                            <br />
                            Sunday: 12 PM - 8 PM
                        </span>
                    </div>

                </div>
            </section>

            {/* CONTACT FORM AND MAP */}
            <section className="contact-main">

                <div className="contact-form-container">
                    <span className="contact-tag">SEND US A MESSAGE</span>

                    <h2>Get in Touch</h2>

                    <p>
                        Fill out the form below and we'll get back to you.
                    </p>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="contact-name">
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="contact-name"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="contact-email">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="contact-email"
                                    name="email"
                                    placeholder="Your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="contact-phone">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="contact-phone"
                                    name="phone"
                                    placeholder="Your phone number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact-message">
                                Your Message
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows="6"
                                placeholder="How can we help you?"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="contact-submit">
                            Send Message
                            <Send size={18} />
                        </button>

                        {status === "success" && (
                            <p className="form-success" role="status">
                                Your message has been sent successfully!
                                Thank you for contacting us.
                            </p>
                        )}

                        {status === "error" && (
                            <p className="form-error" role="alert">
                                Something went wrong. Please try again.
                            </p>
                        )}

                        {status !== "" &&
                            status !== "success" &&
                            status !== "error" && (
                                <p className="form-error" role="alert">
                                    {status}
                                </p>
                            )}

                    </form>
                </div>

                {/* GOOGLE MAP */}
                <div className="contact-map-container">
                    <span className="contact-tag">FIND US</span>
                    <h2>Our Location</h2>

                    <iframe
                        title="Jollof and Co Kitchen Location"
                        src="https://maps.google.com/maps?q=Plot%2014%2C%20Sunrise%20Avenue%2C%20Lekki%2C%20Lagos&t=&z=14&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>

            </section>

            {/* SOCIAL MEDIA */}
            <section className="contact-social">
                <h2>Follow Us on Social Media</h2>
                <p>Stay connected for delicious updates and offers.</p>

                <div className="social-links">
                    <a
                        href="https://www.instagram.com/jollofandco/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                    >
                        <span className="instagram-icon">◎</span>
                    </a>

                    <a
                        href="https://www.facebook.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                    >
                        <span className="facebook-icon">f</span>
                    </a>
                </div>
            </section>

        </main>
    );
}

export default Contact;
