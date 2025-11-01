import Nav from "./components/navbar/navbar";
import Section1 from "./components/page-1/section1";
import Section2 from "./components/page-2/section2";

function App() {
  const products = [
    {
      name: "Classic Leather Jacket",
      price: "$129.99",
      image:
        "https://images.unsplash.com/photo-1761646062286-cd2f3c8574dd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1504",
    },
    {
      name: "Beige Oversized Coat",
      price: "$149.50",
      image:
        "https://images.unsplash.com/photo-1745284300322-1789f1718463?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
    },
    {
      name: "Women's Handbag",
      price: "$89.99",
      image:
        "https://images.unsplash.com/photo-1583882358307-c46d9fdd6258?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdvbWVucyUyMGhhbmRiYWd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
    },
    {
      name: "Minimal Wrist Watch",
      price: "$139.99",
      image:
        "https://images.unsplash.com/photo-1657235895095-e043ce2ebf41?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=465",
    },
    {
      name: "Women's Tote Bag",
      price: "$99.99",
      image:
        "https://images.unsplash.com/photo-1661347365610-db397384e3a6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8V29tZW4ncyUyMFRvdGUlMjBCYWd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
    },
    {
      name: "Casual Linen Shirt",
      price: "$45.00",
      image:
        "https://images.unsplash.com/photo-1558171813-4c088753af8f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2FzdWFsJTIwTGluZW4lMjBTaGlydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
    },
    {
      name: "Cotton Plain T-Shirt",
      price: "$24.99",
      image:
        "https://plus.unsplash.com/premium_photo-1756085509463-59d0110430ba?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q290dG9uJTIwUGxhaW4lMjBULVNoaXJ0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
    },
    {
      name: "Unisex Hoodie",
      price: "$49.99",
      image:
        "https://plus.unsplash.com/premium_photo-1673356302125-c77491af8735?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VW5pc2V4JTIwSG9vZGllfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
    },
    {
      name: "Slim Fit Denim Jeans",
      price: "$59.99",
      image:
        "https://images.unsplash.com/photo-1738618806206-b2cb6331193c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U2xpbSUyMEZpdCUyMERlbmltJTIwSmVhbnN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
    },
  ];

  const products2 = [
    {
      name: "MacBook Air M3",
      price: "$1,099",
      img: "https://images.unsplash.com/photo-1710905261040-e2f8fc20e4b0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWFjYm9vayUyMGFpciUyMG0zfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
    },
    {
      name: "Samsung Galaxy Buds 3",
      price: "$179",
      img: "https://images.unsplash.com/photo-1659353670577-310a54772c6c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fFNhbXN1bmclMjBHYWxheHklMjBCdWRzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
    },
    {
      name: "Samsung Galaxy S24 Ultra",
      price: "$1,199",
      img: "https://images.unsplash.com/photo-1705585174953-9b2aa8afc174?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U2Ftc3VuZyUyMEdhbGF4eSUyMFMyNCUyMFVsdHJhfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
    },
    {
      name: "Ninja Professional Blender",
      price: "$129",
      img: "https://plus.unsplash.com/premium_photo-1663040641193-73bbc50cd6b7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cHJvZmVzc2lvbmFsJTIwYmxlbmRlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
      },
      {
      name: "Cuisinart 12-Cup Coffee Maker",
      price: "$99",
      img: "https://images.unsplash.com/photo-1608354580875-30bd4168b351?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29mZmVlJTIwTWFrZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500",
    },
    {
      name: "GoPro HERO11 Black",
      price: "$499",
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=500",
    },
    { 
      name: "Amazon Echo Dot (5th Gen)",
      price: "$49",
      img: "https://images.unsplash.com/photo-1543512214-318c7553f230?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZWNobyUyMGRvdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
    },
    {
      name: "Sony WH-1000XM5 Headphones",
      price: "$399",
      img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aGVhZHBob25lfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
    }
  ];

  return (
    <div>
      <Nav />
      <Section1 product={products} />
      <Section2 product2={products2} />
    </div>
  );
}

export default App;
