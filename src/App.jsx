import Navbar from './components/Navbar.jsx';
import ProductCard from './components/ProductCard.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import { useState } from 'react';
import SideBar from './components/SideBar.jsx';
function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  function handleAddToCart(products) {
    // setCartCount(cartCount + 1)
    setCartItems([...cartItems, products]);
    console.log(cartItems);
  }
  

  const products = [
    {
      id: 1,
      title: 'One Piece',
      price: '59,99',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvtctxEKPODXyQW7LjXqqPsBhj7ORiYHsIfg&s',
    },
    {
      id: 2,
      title: 'Black Clover',
      price: '40,00',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbZHtvpEF-Qv5QfTZTMHA5sPFJm8TIjbHLAA&s',
    },
    {
      id: 3,
      title: 'Naruto',
      price: '35,00',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBwFVQNdm13POPyzMWlwftFV0JJWGg4dfNrg&s',
    },
    {
      id: 4,
      title: 'Dragon Ball Z',
      price: '55,50',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIUB5aM82rypd-ozrkz-2V_BgHuz5rWjXGgA&s',
    },
    {
      id: 5,
      title: 'Frieren',
      price: '29,90',
      image:
        'https://d14d9vp3wdof84.cloudfront.net/image/589816272436/image_lrj8ph0ss13k51ou71qk7a7d4a/-S897-FWEBP',
    },
    {
      id: 6,
      title: 'Rick and Morty',
      price: '55,50',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEICRagyZ1B_pT6fv8Qu5t7e2eG2gJdSWgrw&s',
    },
    {
      id: 7,
      title: 'Parasyte',
      price: '25,90',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW4bjFhyj7rsqIcPqSil2Z8WkMRPmAaIwuyw&s',
    },
  ];

  return (
    <>
      <Navbar cartCount={cartItems.length}openCart={setIsCartOpen} />
      <main className="main-content">
        <h2>Nossos Produtos</h2>
        <ProductGrid onAddCart={handleAddToCart} products={products} />
        {isCartOpen && <SideBar openCart = {setIsCartOpen} cartItems = {cartItems}/>}
      </main>
    </>
  );
}

export default App;
