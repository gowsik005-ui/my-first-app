import { useState } from 'react'

const faqData = [
  {
    id: 1,
    category: 'ordering',
    question: 'How do I place a custom theme cake order?',
    answer: 'To place a custom cake order, you can use our Contact Us form, email us, or call the bakery directly. We recommend supplying reference photos, desired sizes, flavors, and date/time of your celebration. Our design team will respond with a quote.'
  },
  {
    id: 2,
    category: 'delivery',
    question: 'What are your delivery areas and charges?',
    answer: 'We deliver within a 15-mile radius of our bakery. Standard delivery is free for orders over $50. For orders under $50, a $5 flat delivery fee applies. Delivery slots are scheduled on a first-come, first-served basis.'
  },
  {
    id: 3,
    category: 'ingredients',
    question: 'Do you offer eggless, vegan, or gluten-free options?',
    answer: 'Yes! We offer delicious eggless, dairy-free/vegan, and gluten-friendly options for many of our flavor cakes. Please specify your dietary requirements when ordering. Note: Our bakery handles wheat, nuts, and dairy, so we do not recommend our products for severe allergy sufferers.'
  },
  {
    id: 4,
    category: 'custom',
    question: 'How far in advance should I book my cake order?',
    answer: 'For standard cakes, we request 24–48 hours notice. For complex custom theme cakes and wedding cakes, we recommend booking at least 5–7 days in advance. During peak wedding and holiday seasons, slots fill up quickly.'
  },
  {
    id: 5,
    category: 'storage',
    question: 'How should I store and serve my cake?',
    answer: 'Most of our cakes are best stored in the refrigerator, especially those with fresh fruits or cream cheese frosting. For the best flavor and texture, remove the cake from the fridge and let it sit at room temperature for 20–30 minutes before cutting and serving.'
  },
  {
    id: 6,
    category: 'ordering',
    question: 'What is your cancellation and refund policy?',
    answer: 'Cancellations made more than 48 hours before the scheduled pickup/delivery time are eligible for a full refund. Cancellations made within 48 hours will receive a 50% store credit, as materials may have already been prepared.'
  }
]

const Faq = () => {
  const [activeTab, setActiveTab] = useState('all')
  const [openItems, setOpenItems] = useState({})

  const toggleItem = (id) => {
    setOpenItems(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const filteredFaqs = faqData.filter(faq => {
    if (activeTab === 'all') return true
    return faq.category === activeTab
  })

  return (
    <section className="section">
      <h2>Frequently Asked Questions</h2>
      
      {/* Category Tabs */}
      <div className="faq-tabs">
        <button 
          className={`faq-tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Q&As
        </button>
        <button 
          className={`faq-tab ${activeTab === 'ordering' ? 'active' : ''}`}
          onClick={() => setActiveTab('ordering')}
        >
          Ordering
        </button>
        <button 
          className={`faq-tab ${activeTab === 'delivery' ? 'active' : ''}`}
          onClick={() => setActiveTab('delivery')}
        >
          Delivery
        </button>
        <button 
          className={`faq-tab ${activeTab === 'ingredients' ? 'active' : ''}`}
          onClick={() => setActiveTab('ingredients')}
        >
          Dietary & Ingredients
        </button>
        <button 
          className={`faq-tab ${activeTab === 'custom' ? 'active' : ''}`}
          onClick={() => setActiveTab('custom')}
        >
          Custom Cakes
        </button>
      </div>

      {/* Accordion Container */}
      <div className="faq-accordion">
        {filteredFaqs.length === 0 ? (
          <p className="no-faqs">No questions found in this category.</p>
        ) : (
          filteredFaqs.map(faq => {
            const isOpen = !!openItems[faq.id]
            return (
              <div key={faq.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button 
                  className="faq-item-header" 
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question">{faq.question}</span>
                  <span className="faq-toggle-icon">{isOpen ? '−' : '＋'}</span>
                </button>
                <div className="faq-item-body">
                  <div className="faq-item-content">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}

export default Faq
