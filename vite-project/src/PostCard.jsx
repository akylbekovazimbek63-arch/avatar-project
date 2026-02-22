import React, { useState, useEffect } from "react";
import PostCard from "./PostCard";

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.sampleapis.com/avatar/characters')
      .then((res) => res.json())
      .then((data) => {
        setCharacters(data.slice(0, 20));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Ошибка API:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 style={{color: 'white', textAlign: 'center', marginTop: '50px'}}>Магия загрузки...</h2>;

  return (
    <div style={{ 
      backgroundColor: '#1a1a1b', 
      minHeight: '100vh', 
      padding: '40px 20px', 
      fontFamily: 'Segoe UI, sans-serif' 
    }}>
      <h1 style={{ textAlign: 'center', color: '#f39c12', textTransform: 'uppercase', letterSpacing: '3px' }}>
        Легенды Аватара
      </h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '25px',
        maxWidth: '1200px',
        margin: '40px auto'
      }}>
        {characters.map((char) => (
          <PostCard 
            key={char.id}
            name={char.name}
            image={char.image}
            bio={char.bio}
          />
        ))}
      </div>
    </div>
  );
}

export default App;