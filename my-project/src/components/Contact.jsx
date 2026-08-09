import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setIsSubmitted(false), 5000)
    }, 1200)
  }

  return (
    <section className="section">
      <h2>Contact Us</h2>
      <div className="contact-grid-container">
        
        {/* Contact Info & Details */}
        <div className="contact-info-column">
          <div className="contact-details-card">
            <h3>Visit Our Bakeries</h3>
            <p className="contact-desc">Drop by to taste our fresh treats or pick up your custom orders!</p>
            
            <div className="info-item-group">
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <h4>Address</h4>
                  <p>123 Sweet Tooth Lane, Cake Heaven, CH 56789</p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">✉️</span>
                <div>
                  <h4>Email</h4>
                  <p>contact@buymecakes.com</p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">🕒</span>
                <div>
                  <h4>Opening Hours</h4>
                  <p>Mon - Sun: 9:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Map Widget */}
          <div className="contact-map-card">
            <iframe 
              title="Shop Location"
              src="https://maps.google.com/maps?q=123%20Sweet%20Tooth%20Lane,%20Cake%20Heaven&t=&z=14&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="250" 
              style={{ border: 0, borderRadius: '16px' }} 
              allowFullScreen="" 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-column">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send Us a Message</h3>
            <p className="contact-desc">Have a question or custom cake request? Let us know!</p>
            
            {isSubmitted && (
              <div className="form-success-alert">
                ✨ Thank you! Your message has been sent successfully. We will get back to you shortly.
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="contact-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="contact-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Custom Cake Inquiry"
                className="contact-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your celebration, cake flavors, or any design ideas..."
                className="contact-input contact-textarea"
              />
            </div>

            <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message ✉️'}
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}

export default Contact
