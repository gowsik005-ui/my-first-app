const FlavourCakes = ({ cart, addToCart }) => {
  const flavourCakes = [
    { id: 101, name: 'Strawberry Shortcake', price: 28, desc: 'Fresh strawberries with whipped cream and sponge.', image: '/cakes picture/straberry shortcake', rating: 5.20 },
    { id: 102, name: 'Carrot Cake', price: 26, desc: 'Moist carrot cake with cream cheese frosting.', image: '/cakes picture/carrot cake', rating: 5.00 },
    { id: 103, name: 'Cheesecake Classic', price: 32, desc: 'Creamy New York style cheesecake.', image: '/cakes picture/cheese cake', rating: 4.80 },
    { id: 104, name: 'Tiramisu Cake', price: 30, desc: 'Italian-inspired layered tiramisu cake.', image: '/cakes picture/tiramisu cake', rating: 5.00 },
    { id: 105, name: 'Coconut Dream', price: 27, desc: 'Tropical coconut layers with white chocolate.', image: '/cakes picture/coconut dream cake', rating: 4.50 },
    { id: 106, name: 'Pistachio Delight', price: 34, desc: 'Luxurious pistachio cake with pistachio cream.', image: '/cakes picture/pistachio delight', rating: 5.20 },
    { id: 107, name: 'Matcha Green Tea Cake', price: 29, desc: 'Japanese matcha with white chocolate ganache.', image: '/cakes picture/Earl Grey Tea Cake', rating: 6.00 },
    { id: 108, name: 'Blueberry Bliss', price: 25, desc: 'Blueberry sponge with berry compote.', image: '/cakes picture/blueberry bliss', rating: 5.20 },
    { id: 109, name: 'Salted Caramel', price: 31, desc: 'Buttery caramel with sea salt topping.', image: '/cakes picture/salted caramel', rating: 4.80 },
    { id: 110, name: 'Black Forest Cake', price: 33, desc: 'Chocolate sponge with cherries and whipped cream.', image: '/cakes picture/blackforest', rating: 5.40 },
    { id: 111, name: 'Pineapple Upside Down', price: 24, desc: 'Classic pineapple with caramelized topping.', image: '/cakes picture/pineapple cake', rating: 4.50 },
    { id: 112, name: 'Vanilla Lavender', price: 28, desc: 'Delicate vanilla with floral lavender notes.', image: '/cakes picture/vannila lavender', rating: 4.50 },
    { id: 113, name: 'Honey Walnut', price: 26, desc: 'Sweet honey sponge with crushed walnuts.', image: '/cakes picture/honey valnut', rating: 4.20 },
    { id: 114, name: 'Raspberry Mousse', price: 29, desc: 'Light raspberry mousse with dark chocolate base.', image: '/cakes picture/raspberry mousse', rating: 5.00 },
    { id: 115, name: 'Almond Joy Cake', price: 27, desc: 'Coconut, almonds, and chocolate combination.', image: '/cakes picture/almond joy cake', rating: 6.20 },
    { id: 116, name: 'Mango Passion Fruit', price: 30, desc: 'Tropical mango with passion fruit curd.', image: '/cakes picture/mango passion fruit', rating: 6.00 },
    { id: 117, name: 'Oreo Dream', price: 25, desc: 'Layers of cookies and cream frosting.', image: '/cakes picture/oreo dream cake', rating: 5.50 },
    { id: 118, name: 'Earl Grey Tea Cake', price: 28, desc: 'Sophisticated earl grey with lemon zest.', image: '/cakes picture/Earl Grey Tea Cake', rating: 7.00 },
    { id: 119, name: 'Nutella Paradise', price: 31, desc: 'Decadent hazelnut chocolate spread layers.', image: '/cakes picture/Nutella Paradise', rating: 7.20 },
    { id: 120, name: 'Lychee Rose Cake', price: 32, desc: 'Exotic lychee with delicate rose water.', image: '/cakes picture/Lychee Rose Cake', rating: 5.60 },
    { id: 121, name: 'Coffee Mocha Cake', price: 26, desc: 'Rich coffee with smooth mocha frosting.', image: '/cakes picture/Coffee Mocha Cake', rating: 5.80 },
    { id: 122, name: 'Pomegranate Cranberry', price: 29, desc: 'Tartness of pomegranate and cranberry.', image: '/cakes picture/Pomegranate Cranberry', rating: 6.00 },
  ]

  const StarRating = ({ rating }) => {
    const stars = Math.floor(rating)
    const hasHalf = rating % 1 !== 0
    return (
      <div className="star-rating">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={`star ${i < stars ? 'filled' : i === stars && hasHalf ? 'half' : ''}`}>★</span>
        ))}
        <span className="rating-value">({rating})</span>
      </div>
    )
  }

  return (
    <section className="section">
      <h2>Flavour Cakes</h2>
      <div className="product-grid">
        {flavourCakes.map(cake => (
          <div key={cake.id} className="product-card">
            <div className="product-icon">
              {cake.image.startsWith('/cakes') ? (
                <img src={cake.image} alt={cake.name} className="cake-image" />
              ) : (
                <div className="emoji-icon">{cake.image}</div>
              )}
            </div>
            <h3>{cake.name}</h3>
            <p>{cake.desc}</p>
            <StarRating rating={cake.rating} />
            <div className="product-footer">
              <span>${cake.price.toFixed(2)}</span>
              <button className="btn btn-primary" onClick={() => addToCart(cake)}>Add to cart</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FlavourCakes
