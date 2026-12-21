require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const mongoose = require('mongoose');
const Product = require('./models/Product');

const sampleProducts = [
  {
    name: 'Caramel Macchiato',
    description: 'Espresso with vanilla syrup, milk, and caramel drizzle',
    price: 220,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400'
  },
  {
    name: 'Cappuccino',
    description: 'Rich espresso topped with steamed milk foam',
    price: 190,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400'
  },
  {
    name: 'Cafe Latte',
    description: 'Smooth espresso with steamed milk and light foam',
    price: 200,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400'
  },
  {
    name: 'Espresso Shot',
    description: 'Bold, concentrated shot of pure coffee',
    price: 120,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400'
  },
  {
    name: 'Americano',
    description: 'Classic espresso blended with hot water for a bold flavor',
    price: 170,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'
  },
  {
    name: 'Mocha',
    description: 'Espresso with rich chocolate and steamed milk',
    price: 230,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400'
  },
  {
    name: 'Vanilla Latte',
    description: 'Smooth espresso with creamy milk and vanilla syrup',
    price: 220,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1494314671902-399b18174975?w=400'
  },
  {
    name: 'Cold Brew',
    description: 'Slow-steeped, super smooth cold coffee',
    price: 200,
    category: 'Cold Coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400'
  },
  {
    name: 'Midnight Brew',
    description: 'A smooth blend with a bold coffee taste',
    price: 179,
    category: 'Cold Coffee',
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400'
  },
  {
    name: 'Vanilla Cold Coffee',
    description: 'Refreshing cold coffee with vanilla flavor',
    price: 210,
    category: 'Cold Coffee',
    image: 'https://plus.unsplash.com/premium_photo-1755520880466-ead66a6f47c0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    name: 'Java Chip Frappuccino',
    description: 'Coffee blended with chocolate chips and whipped cream',
    price: 250,
    category: 'Frappuccino',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400'
  },
  {
    name: 'Caramel Frappuccino',
    description: 'Creamy blended coffee topped with whipped cream and caramel',
    price: 260,
    category: 'Frappuccino',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400'
  },
  {
    name: 'Blueberry Muffin',
    description: 'Freshly baked muffin loaded with blueberries',
    price: 150,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400'
  },
  {
    name: 'Grilled Cheese Sandwich',
    description: 'Toasted sandwich with melted cheese and herbs',
    price: 180,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400'
  },
  {
    name: 'Club Sandwich',
    description: 'Triple-layered sandwich with chicken, egg, lettuce and mayo',
    price: 200,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=400'
  },
  {
    name: 'Paneer Tikka Sandwich',
    description: 'Spiced grilled paneer with mint chutney and fresh veggies',
    price: 170,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400'
  },
  {
    name: 'French Fries',
    description: 'Crispy golden fries served with tangy dip',
    price: 110,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400'
  },
  {
    name: 'Butter Croissant',
    description: 'Flaky, buttery French pastry baked fresh daily',
    price: 130,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400'
  },
  {
    name: 'Chocolate Chip Cookie',
    description: 'Classic soft-baked cookie loaded with chocolate chips',
    price: 90,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400'
  },
  {
    name: 'Cinnamon Roll',
    description: 'Warm, gooey roll with cinnamon and cream cheese glaze',
    price: 160,
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400'
  },
  {
    name: 'Chocolate Milkshake',
    description: 'Thick and creamy shake blended with rich chocolate',
    price: 190,
    category: 'Shakes',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400'
  },
  {
    name: 'Strawberry Milkshake',
    description: 'Fresh strawberries blended with creamy milk and ice cream',
    price: 190,
    category: 'Shakes',
    image: 'https://images.unsplash.com/photo-1686638745403-d21193f16b2f?w=400'
  },
  {
    name: 'Oreo Milkshake',
    description: 'Crushed Oreo cookies blended into a rich creamy shake',
    price: 210,
    category: 'Shakes',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400'
  },
  {
    name: 'Cookies & Cream Shake',
    description: 'Creamy shake blended with chocolate cookies',
    price: 220,
    category: 'Shakes',
    image: 'https://images.unsplash.com/photo-1619158401201-8fa932695178?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Q29va2llcyUyMCUyNiUyMENyZWFtJTIwU2hha2V8ZW58MHx8MHx8fDA%3D'
  },
  {
    name: 'Mango Smoothie',
    description: 'Fresh mango blended with yogurt and a hint of honey',
    price: 170,
    category: 'Smoothies',
    image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400'
  },
  {
    name: 'Blueberry Smoothie',
    description: 'Antioxidant-rich blueberries blended with yogurt and honey',
    price: 180,
    category: 'Smoothies',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400'
  },
  {
    name: 'Strawberry Banana Smoothie',
    description: 'Sweet strawberries and banana blended with creamy yogurt',
    price: 175,
    category: 'Smoothies',
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400'
  },
  {
    name: 'Chocolate Brownie',
    description: 'Rich, fudgy brownie topped with a scoop of vanilla ice cream',
    price: 180,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400'
  },
  {
    name: 'New York Cheesecake',
    description: 'Creamy, smooth cheesecake with a buttery biscuit base',
    price: 220,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400'
  },
  {
    name: 'Chocolate Lava Cake',
    description: 'Warm cake with a delicious molten chocolate center',
    price: 210,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400'
  },
  {
    name: 'Red Velvet Cake',
    description: 'Soft red velvet cake with cream cheese frosting',
    price: 230,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400'
  },
  {
    name: 'Tiramisu',
    description: 'Classic Italian coffee-flavored dessert',
    price: 240,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400'
  },
  {
    name: 'Blueberry Cheesecake',
    description: 'Creamy cheesecake topped with fresh blueberry sauce',
    price: 240,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400'
  },
  {
    name: 'Margherita Pizza Slice',
    description: 'Classic slice topped with tomato sauce, mozzarella and basil',
    price: 140,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400'
  },
  {
    name: 'Pepperoni Pizza Slice',
    description: 'Loaded with spicy pepperoni and melted cheese',
    price: 160,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400'
  },
  {
    name: 'Veggie Supreme Slice',
    description: 'Bell peppers, olives, onions and mushrooms on a cheesy base',
    price: 150,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400'
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected for seeding');
    await Product.deleteMany();
    await Product.insertMany(sampleProducts);
    console.log('Products added successfully');
    mongoose.connection.close();
  })
  .catch((err) => console.log('Error:', err));