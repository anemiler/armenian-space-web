import React from "react";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import "../styles/contact.css";

export function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
};

const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
};


    return (
        <div className="contact-page">
            <div className="contact-header">
                <h1>Contact Us</h1>
                <p>
                    Have questions about ArmenianJobs? We're here to help you connect
                    with opportunities and grow your career.
                </p>
            </div>

            <div className="contact-grid">
                {/* Info section */}
                <div className="contact-info">
                    <div className="info-card">
                        <div className="info-icon violet">
                            <Mail size={20} />
                        </div>
                        <div>
                            <h3>Email Us</h3>
                            <p className="text-main">support@armenianjobs.com</p>
                            <p className="text-sub">We'll respond within 24 hours</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <div className="info-icon blue">
                            <Phone size={20} />
                        </div>
                        <div>
                            <h3>Call Us</h3>
                            <p className="text-main">(818) 555-0123</p>
                            <p className="text-sub">
                                Monday - Friday, 9 AM - 6 PM PST
                            </p>
                        </div>
                    </div>

                    <div className="info-card">
                        <div className="info-icon green">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <h3>Visit Us</h3>
                            <p className="text-main">123 Armenian Way<br />Los Angeles, CA</p>
                            <p className="text-sub">By appointment only</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <div className="info-icon yellow">
                            <Clock size={20} />
                        </div>
                        <div>
                            <h3>Business Hours</h3>
                            <p className="text-main">Mon - Fri: 9:00 - 18:00</p>
                            <p className="text-main">Sat: 10:00 - 14:00</p>
                            <p className="text-main">Sun: Closed</p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="contact-form">
                    {isSubmitted ? (
                        <div className="success-message">
                            <div className="success-icon">
                                <CheckCircle size={32} />
                            </div>
                            <h3>Message Sent!</h3>
                            <p>
                                Thank you for contacting us. We'll get back to you within 24 hours.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div>
                                    <label>Name *</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => handleInputChange("name", e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label>Email *</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => handleInputChange("email", e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label>Subject *</label>
                                <input
                                    type="text"
                                    value={formData.subject}
                                    onChange={(e) => handleInputChange("subject", e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label>Message *</label>
                                <textarea
                                    rows={6}
                                    value={formData.message}
                                    onChange={(e) => handleInputChange("message", e.target.value)}
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="send-btn">
                                <Send size={16} /> Send Message
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
