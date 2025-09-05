"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface Pokemon {
  name: string;
  url: string;
}

interface PokemonDetails {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    front_shiny: string;
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  abilities: Array<{
    ability: {
      name: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
}

export default function Home() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);

  // Fetch Pokemon list
  const fetchPokemonList = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Pokemon List:', data);
      setPokemon(data.results);
      
    } catch (error) {
      console.error('❌ Error fetching Pokemon list:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch individual Pokemon details
  const fetchPokemonDetails = async (url: string) => {
    try {
      setDetailLoading(true);
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('✅ Pokemon Details:', data);
      setSelectedPokemon(data);
      
    } catch (error) {
      console.error('❌ Error fetching Pokemon details:', error);
    } finally {
      setDetailLoading(false);
    }
  };

  // Handle Pokemon click
  const handlePokemonClick = (pokemonData: Pokemon) => {
    fetchPokemonDetails(pokemonData.url);
  };

  // Close modal
  const closeModal = () => {
    setSelectedPokemon(null);
  };

  // Fetch Pokemon list on component mount
  useEffect(() => {
    fetchPokemonList();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ 
            color: 'white', 
            fontSize: '3rem', 
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
            marginBottom: '0.5rem'
          }}>
            🔥 Pokédex
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem' }}>
            Discover and explore the world of Pokémon
          </p>
        </header>

        {loading ? (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            height: '200px',
            color: 'white',
            fontSize: '1.5rem'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '50px', 
                height: '50px', 
                border: '4px solid rgba(255,255,255,0.3)',
                borderTop: '4px solid white',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 1rem'
              }}></div>
              Loading Pokémon...
            </div>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem'
          }}>
            {pokemon.map((poke, index) => (
              <div
                key={poke.name}
                onClick={() => handlePokemonClick(poke)}
                style={{
                  background: 'rgba(255,255,255,0.95)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  border: '2px solid transparent'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
                  e.currentTarget.style.borderColor = '#667eea';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: `url(https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png)`,
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  margin: '0 auto 1rem',
                  border: '3px solid #f0f0f0',
                  borderRadius: '50%'
                }}></div>
                <h3 style={{
                  margin: '0',
                  color: '#333',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  textTransform: 'capitalize'
                }}>
                  {poke.name}
                </h3>
                <p style={{
                  margin: '0.5rem 0 0',
                  color: '#666',
                  fontSize: '0.9rem'
                }}>
                  #{String(index + 1).padStart(3, '0')}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Pokemon Detail Modal */}
        {selectedPokemon && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            padding: '2rem'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '2rem',
              maxWidth: '500px',
              width: '100%',
              maxHeight: '80vh',
              overflow: 'auto',
              position: 'relative'
            }}>
              <button
                onClick={closeModal}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: '#ff4757',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  fontWeight: 'bold'
                }}
              >
                ×
              </button>

              {detailLoading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    border: '4px solid #f3f3f3',
                    borderTop: '4px solid #667eea',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    margin: '0 auto 1rem'
                  }}></div>
                  Loading details...
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  <h2 style={{
                    margin: '0 0 1rem',
                    color: '#333',
                    fontSize: '2rem',
                    textTransform: 'capitalize'
                  }}>
                    {selectedPokemon.name}
                  </h2>
                  
                  <div style={{ marginBottom: '1.5rem' }}>
                    <Image
                      src={selectedPokemon.sprites.front_default}
                      alt={selectedPokemon.name}
                      width={150}
                      height={150}
                      style={{ objectFit: 'contain' }}
                    />
                  </div>

                  <div style={{ textAlign: 'left' }}>
                    <div style={{ marginBottom: '1rem' }}>
                      <strong>ID:</strong> #{selectedPokemon.id}
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                      <strong>Height:</strong> {selectedPokemon.height / 10} m
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                      <strong>Weight:</strong> {selectedPokemon.weight / 10} kg
                    </div>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <strong>Types:</strong>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                        {selectedPokemon.types.map((type) => (
                          <span
                            key={type.type.name}
                            style={{
                              background: '#667eea',
                              color: 'white',
                              padding: '0.25rem 0.75rem',
                              borderRadius: '15px',
                              fontSize: '0.9rem',
                              textTransform: 'capitalize'
                            }}
                          >
                            {type.type.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                      <strong>Abilities:</strong>
                      <div style={{ marginTop: '0.5rem' }}>
                        {selectedPokemon.abilities.map((ability, index) => (
                          <span key={ability.ability.name}>
                            {index > 0 && ', '}
                            <span style={{ textTransform: 'capitalize' }}>
                              {ability.ability.name.replace('-', ' ')}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <strong>Base Stats:</strong>
                      <div style={{ marginTop: '0.5rem' }}>
                        {selectedPokemon.stats.map((stat) => (
                          <div key={stat.stat.name} style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between',
                            marginBottom: '0.25rem'
                          }}>
                            <span style={{ textTransform: 'capitalize' }}>
                              {stat.stat.name.replace('-', ' ')}:
                            </span>
                            <span style={{ fontWeight: 'bold' }}>
                              {stat.base_stat}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
