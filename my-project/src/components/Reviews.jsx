import { useState } from 'react'

const initialReviews = [
  {
    id: 1,
    name: 'Eleanor Vance',
    rating: 5,
    date: 'July 10, 2026',
    flavor: 'Chocolate Fudge Cake',
    text: 'Absolutely mouth-watering! The chocolate layers were incredibly rich, and the ganache was smooth as silk. Highly recommend for birthdays!',
    verified: true
  },
  {
    id: 2,
    name: 'Marcus Brody',
    rating: 5,
    date: 'July 05, 2026',
    flavor: 'Strawberry Shortcake',
    text: 'Perfect sweetness balance! The whipped cream was so light, and the strawberries tasted freshly picked. Will order again next weekend.',
    verified: true
  },
  {
    id: 3,
    name: 'Sophia Loren',
    rating: 4,
    date: 'June 28, 2026',
    flavor: 'Red Velvet Cake',
    text: 'Very moist and beautifully styled with cream cheese frosting. It was a big hit at the dinner party. Only minor issue was a slight delivery delay.',
    verified: true
  },
  {
    id: 4,
    name: 'David Miller',
    rating: 5,
    date: 'June 22, 2026',
    flavor: 'Anniversary Theme Cake',
    text: 'We ordered a custom theme cake for our 10th anniversary. It looked exactly like the picture, and the detail work was stunning. Everyone loved the vanilla lavender base!',
    verified: true
  }
]

const Reviews = () => {
  const [reviews, setReviews] = useState(initialReviews)
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    flavor: 'Chocolate Fudge Cake',
    text: ''
  })
  const [isSuccess, setIsSuccess] = useState(false)

  // Calculate statistics
  const totalReviews = reviews.length
  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
  
  const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  reviews.forEach(r => {
    ratingCounts[r.rating] = (ratingCounts[r.rating] || 0) + 1
  })

  const getPercentage = (count) => {
    return totalReviews > 0 ? ((count / totalReviews) * 100).toFixed(0) : 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!newReview.name.trim() || !newReview.text.trim()) return

    const submission = {
      id: Date.now(),
      name: newReview.name,
      rating: Number(newReview.rating),
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      flavor: newReview.flavor,
      text: newReview.text,
      verified: false
    }

    setReviews(prev => [submission, ...prev])
    setNewReview({ name: '', rating: 5, flavor: 'Chocolate Fudge Cake', text: '' })
    setIsSuccess(true)
    setTimeout(() => setIsSuccess(false), 4000)
  }

  const StarRating = ({ rating, interactive = false, onRatingSelect }) => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span 
            key={star} 
            className={`star ${star <= rating ? 'filled' : ''} ${interactive ? 'star-hoverable' : ''}`}
            onClick={() => interactive && onRatingSelect(star)}
          >
            ★
          </span>
        ))}
      </div>
    )
  }

  return (
    <section className="section">
      <h2>Customer Reviews</h2>
      
      {/* Reviews Dashboard Summary */}
      <div className="reviews-dashboard">
        <div className="dashboard-summary">
          <div className="average-rating-large">{averageRating}</div>
          <StarRating rating={Math.round(averageRating)} />
          <div className="total-reviews-count">Based on {totalReviews} reviews</div>
        </div>

        <div className="dashboard-bars">
          {[5, 4, 3, 2, 1].map(stars => {
            const count = ratingCounts[stars] || 0
            const percent = getPercentage(count)
            return (
              <div key={stars} className="rating-bar-row">
                <span className="bar-label">{stars} ★</span>
                <div className="rating-bar-bg">
                  <div className="rating-bar-fill" style={{ width: `${percent}%` }} />
                </div>
                <span className="bar-percent">{percent}%</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="contact-grid-container">
        {/* Review list */}
        <div className="contact-info-column">
          <div className="reviews-list-container">
            <h3>Testimonials ({totalReviews})</h3>
            <p className="contact-desc">See what our community has to say about their bakery experiences.</p>
            
            <div className="reviews-stack">
              {reviews.map(r => (
                <div key={r.id} className="review-card">
                  <div className="review-header">
                    <div>
                      <h4 className="review-author">{r.name}</h4>
                      <div className="review-meta">
                        <span className="review-date">{r.date}</span>
                        {r.verified && <span className="verified-badge">✓ Verified Buyer</span>}
                      </div>
                    </div>
                    <StarRating rating={r.rating} />
                  </div>
                  
                  <div className="reviewed-flavor">Reviewed: <span>{r.flavor}</span></div>
                  <p className="review-text">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leave a Review Form */}
        <div className="contact-form-column">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Share Your Experience</h3>
            <p className="contact-desc">Help us make your celebrations even sweeter by leaving feedback.</p>

            {isSuccess && (
              <div className="form-success-alert">
                ✨ Thank you! Your review has been submitted and added to the testimonials dashboard.
              </div>
            )}

            <div className="form-group">
              <label htmlFor="rev-name">Your Name</label>
              <input
                type="text"
                id="rev-name"
                required
                value={newReview.name}
                onChange={(e) => setNewReview(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Eleanor Vance"
                className="contact-input"
              />
            </div>

            <div className="form-group">
              <label>Rating</label>
              <StarRating 
                rating={newReview.rating} 
                interactive={true} 
                onRatingSelect={(r) => setNewReview(prev => ({ ...prev, rating: r }))} 
              />
            </div>

            <div className="form-group">
              <label htmlFor="rev-flavor">Choose Cake Flavor / Theme</label>
              <select
                id="rev-flavor"
                value={newReview.flavor}
                onChange={(e) => setNewReview(prev => ({ ...prev, flavor: e.target.value }))}
                className="contact-input"
                style={{ appearance: 'none', background: 'rgba(26, 13, 5, 0.8)' }}
              >
                <option value="Classic Vanilla Cake">Classic Vanilla Cake</option>
                <option value="Chocolate Fudge Cake">Chocolate Fudge Cake</option>
                <option value="Red Velvet Cake">Red Velvet Cake</option>
                <option value="Strawberry Shortcake">Strawberry Shortcake</option>
                <option value="Cheesecake Classic">Cheesecake Classic</option>
                <option value="Tiramisu Cake">Tiramisu Cake</option>
                <option value="Anniversary Theme Cake">Anniversary Theme Cake</option>
                <option value="Cartoon Theme Cake">Cartoon Theme Cake</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="rev-text">Your Review</label>
              <textarea
                id="rev-text"
                required
                rows="4"
                value={newReview.text}
                onChange={(e) => setNewReview(prev => ({ ...prev, text: e.target.value }))}
                placeholder="Describe the texture, taste, looks, or service..."
                className="contact-input contact-textarea"
              />
            </div>

            <button type="submit" className="btn btn-primary submit-btn">
              Submit Review ★
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Reviews
