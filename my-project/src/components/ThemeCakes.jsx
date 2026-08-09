const themeCakes = [
  {
    id: 1,
    name: 'Anniversary Theme Cake',
    image: '/cakes picture/anniversary theme cake',
    description: 'Elegant anniversary design with soft florals, golden accents, and a romantic celebration feel.'
  },
  {
    id: 2,
    name: 'Baker Theme Cake',
    image: '/cakes picture/baker theme cake',
    description: 'Cheerful bakery-inspired cake with playful baking details and a cozy handmade charm.'
  },
  {
    id: 3,
    name: 'Candyland Theme Cake',
    image: '/cakes picture/candyland theme cake',
    description: 'Bright candy-inspired decoration with colorful sweets and a whimsical fairytale style.'
  },
  {
    id: 4,
    name: 'Car Theme Cake',
    image: '/cakes picture/car theme cakes',
    description: 'Sporty car-themed cake with bold shapes and exciting motion-inspired details.'
  },
  {
    id: 5,
    name: 'Cartoon Theme Cake',
    image: '/cakes picture/cartoon theme cake',
    description: 'Vibrant cartoon-style cake bursting with colors and playful character charm.'
  },
  {
    id: 6,
    name: 'Doctor Theme Cake',
    image: '/cakes picture/doctor theme cake',
    description: 'Polished doctor-themed cake with neat details and a professional celebratory look.'
  },
  {
    id: 7,
    name: 'Krishna Theme Cake',
    image: '/cakes picture/krishna theme cake',
    description: 'Graceful Krishna-inspired cake with spiritual elegance, rich color, and festive beauty.'
  },
  {
    id: 8,
    name: 'Painter Theme Cake',
    image: '/cakes picture/painter artist theme cake',
    description: 'Creative painter-themed cake featuring bold brush strokes and artistic flair.'
  },
  {
    id: 9,
    name: 'Photo Theme Cake',
    image: '/cakes picture/photo theme cakes',
    description: 'Personalized photo cake turning cherished memories into a beautiful edible design.'
  }
]

const ThemeCakes = () => {
  return (
    <section className="section">
      <h2>Theme Cakes</h2>
      <div className="theme-grid">
        {themeCakes.map(theme => (
          <div key={theme.id} className="theme-card">
            <div className="theme-image-wrap">
              <img src={theme.image} alt={theme.name} className="theme-image" />
            </div>
            <div className="theme-card-body">
              <h3>{theme.name}</h3>
              <p>{theme.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ThemeCakes
