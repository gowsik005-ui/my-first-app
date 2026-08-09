const image = (name) => `/cakes%20picture/${encodeURIComponent(name)}`

export const products = [
  { id: 1, name: 'Classic Vanilla Cake', category: 'Classic', price: 25, desc: 'Light vanilla sponge with buttercream frosting.', image: image('classic vannila cake.jpg'), stock: 24 },
  { id: 2, name: 'Chocolate Fudge Cake', category: 'Chocolate', price: 30, desc: 'Rich chocolate layers with silky ganache.', image: image('chocolate fudge cake.jpg'), stock: 18 },
  { id: 3, name: 'Red Velvet Cake', category: 'Classic', price: 32, desc: 'Velvety cake with cream cheese frosting.', image: image('red velvet cake.webp'), stock: 12 },
  { id: 4, name: 'Lemon Drizzle Cake', category: 'Fruit', price: 22, desc: 'Zesty lemon cake finished with syrup glaze.', image: image('lemon drizzle cake'), stock: 20 },
  { id: 5, name: 'Strawberry Shortcake', category: 'Fruit', price: 28, desc: 'Fresh strawberries, cream and soft sponge.', image: image('straberry shortcake'), stock: 15 },
  { id: 6, name: 'Carrot Cake', category: 'Classic', price: 26, desc: 'Moist carrot cake with cream cheese frosting.', image: image('carrot cake'), stock: 10 },
  { id: 7, name: 'Cheesecake Classic', category: 'Classic', price: 32, desc: 'Creamy New York style cheesecake.', image: image('cheese cake'), stock: 8 },
  { id: 8, name: 'Tiramisu Cake', category: 'Chocolate', price: 30, desc: 'Coffee-soaked layers with mascarpone cream.', image: image('tiramisu cake'), stock: 14 },
  { id: 9, name: 'Pistachio Delight', category: 'Specialty', price: 34, desc: 'Luxurious pistachio cake with pistachio cream.', image: image('pistachio delight'), stock: 9 },
  { id: 10, name: 'Blueberry Bliss', category: 'Fruit', price: 25, desc: 'Blueberry sponge with berry compote.', image: image('blueberry bliss'), stock: 16 },
  { id: 11, name: 'Salted Caramel', category: 'Chocolate', price: 31, desc: 'Buttery caramel with a sea-salt finish.', image: image('salted caramel'), stock: 11 },
  { id: 12, name: 'Black Forest Cake', category: 'Chocolate', price: 33, desc: 'Chocolate sponge, cherries and whipped cream.', image: image('blackforest'), stock: 7 },
]

export const categories = ['All', ...new Set(products.map((product) => product.category))]

export const demoOrders = [
  { id: '#1048', customer: 'Eleanor Vance', date: 'Jul 28, 2026', status: 'Delivered', total: 57 },
  { id: '#1047', customer: 'Marcus Brody', date: 'Jul 27, 2026', status: 'Preparing', total: 85 },
  { id: '#1046', customer: 'Sophia Loren', date: 'Jul 26, 2026', status: 'New', total: 32 },
  { id: '#1045', customer: 'David Miller', date: 'Jul 25, 2026', status: 'Delivered', total: 116 },
]

export const demoCustomers = [
  { name: 'Eleanor Vance', email: 'eleanor@example.com', orders: 8, spent: 286 },
  { name: 'Marcus Brody', email: 'marcus@example.com', orders: 5, spent: 174 },
  { name: 'Sophia Loren', email: 'sophia@example.com', orders: 4, spent: 142 },
  { name: 'David Miller', email: 'david@example.com', orders: 3, spent: 116 },
]
