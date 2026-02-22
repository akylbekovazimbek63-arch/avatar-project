import React, { useState, useEffect } from "react";

const fallbackCharacters = [
  { id: 1, name: "Aang", photo: "https://static.wikia.nocookie.net/avatar/images/a/ae/Aang_at_Jasmine_Dragon.png", nation: "Air Nomad" },
  { id: 2, name: "Katara", photo: "https://static.wikia.nocookie.net/avatar/images/7/7a/Katara_smiling.png", nation: "Water Tribe" },
  { id: 3, name: "Sokka", photo: "https://static.wikia.nocookie.net/avatar/images/c/cc/Sokka.png", nation: "Water Tribe" },
  { id: 4, name: "Toph Beifong", photo: "https://static.wikia.nocookie.net/avatar/images/4/46/Toph_Beifong.png", nation: "Earth Kingdom" },
  { id: 5, name: "Zuko", photo: "https://static.wikia.nocookie.net/avatar/images/4/4b/Zuko.png", nation: "Fire Nation" },
  { id: 6, name: "Iroh", photo: "https://static.wikia.nocookie.net/avatar/images/c/c1/Iroh_smiling.png", nation: "Fire Nation" },
  { id: 7, name: "Azula", photo: "https://static.wikia.nocookie.net/avatar/images/1/12/Azula.png", nation: "Fire Nation" },
  { id: 8, name: "Appa", photo: "https://static.wikia.nocookie.net/avatar/images/6/65/Appa_flying.png", nation: "Air Nomad" },
  { id: 9, name: "Momo", photo: "https://static.wikia.nocookie.net/avatar/images/4/43/Momo.png", nation: "Air Nomad" },
  { id: 10, name: "Suki", photo: "https://static.wikia.nocookie.net/avatar/images/7/73/Suki.png", nation: "Kyoshi Island" },
  { id: 11, name: "Mai", photo: "https://static.wikia.nocookie.net/avatar/images/e/e1/Mai.png", nation: "Fire Nation" },
  { id: 12, name: "Ty Lee", photo: "https://static.wikia.nocookie.net/avatar/images/a/a1/Ty_Lee.png", nation: "Fire Nation" },
  { id: 13, name: "Ozai", photo: "https://static.wikia.nocookie.net/avatar/images/d/d3/Ozai.png", nation: "Fire Nation" },
  { id: 14, name: "Roku", photo: "https://static.wikia.nocookie.net/avatar/images/f/f6/Roku.png", nation: "Fire Nation" },
  { id: 15, name: "Kyoshi", photo: "https://static.wikia.nocookie.net/avatar/images/0/07/Kyoshi.png", nation: "Earth Kingdom" },
  { id: 16, name: "Bumi", photo: "https://static.wikia.nocookie.net/avatar/images/b/b6/Bumi.png", nation: "Earth Kingdom" },
  { id: 17, name: "Jet", photo: "https://static.wikia.nocookie.net/avatar/images/e/e0/Jet.png", nation: "Earth Kingdom" },
  { id: 18, name: "Zhao", photo: "https://static.wikia.nocookie.net/avatar/images/4/45/Zhao.png", nation: "Fire Nation" },
  { id: 19, name: "Yue", photo: "https://static.wikia.nocookie.net/avatar/images/a/a8/Yue.png", nation: "Water Tribe" },
  { id: 20, name: "Hakoda", photo: "https://static.wikia.nocookie.net/avatar/images/2/2b/Hakoda.png", nation: "Water Tribe" }
];

const PostCard = ({ name, photo, nation }) => {
  const cleanUrl = photo ? photo.split('/revision')[0] : "";
  const finalSrc = cleanUrl 
    ? `https://images.weserv.nl/?url=${encodeURIComponent(cleanUrl)}&w=350&h=300&fit=cover`
    : "https://via.placeholder.com/350x300?text=No+Image";

  return (
    <div style={{
      backgroundColor: '#222',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ width: '100%', height: '300px', backgroundColor: '#333' }}>
        <img 
          src={finalSrc} 
          alt={name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => { e.target.src = "https://via.placeholder.com/350x300?text=Image+Error"; }}
        />
      </div>
      <div style={{ padding: '20px' }}>
        <h3 style={{ color: '#f39c12', margin: '0 0 8px 0', fontSize: '1.3rem' }}>{name}</h3>
        <p style={{ color: '#aaa', margin: 0, fontSize: '0.9rem' }}>
          <strong>Народ:</strong> {nation}
        </p>
      </div>
    </div>
  );
};

export default function App() {
  const [chars, setChars] = useState([]);

  useEffect(() => {
    fetch('https://last-airbender-api.herokuapp.com/api/v1/characters?perPage=20')
      .then(res => res.json())
      .then(data => {
        if (data && Array.isArray(data)) {
          const combined = data.map(apiChar => {
            const fallback = fallbackCharacters.find(f => 
              f.name.toLowerCase().trim() === apiChar.name.toLowerCase().trim()
            );

            return {
              id: apiChar._id || Math.random(),
              name: apiChar.name,
              photo: fallback ? fallback.photo : (apiChar.photoUrl || ""),
              nation: apiChar.affiliation || fallback?.nation || "Мир Аватара"
            };
          });
          setChars(combined);
        } else {
          setChars(fallbackCharacters);
        }
      })
      .catch(() => setChars(fallbackCharacters));
  }, []);

  return (
    <div style={{ backgroundColor: '#111', minHeight: '100vh', padding: '40px 20px', color: '#fff' }}>
      <h1 style={{ textAlign: 'center', color: '#f39c12', marginBottom: '40px' }}>ЛЕГЕНДЫ АВАТАРА</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {chars.map(char => (
          <PostCard key={char.id} name={char.name} photo={char.photo} nation={char.nation} />
        ))}
      </div>
    </div>
  );
}