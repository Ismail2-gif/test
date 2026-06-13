import { useEffect, useState } from "react";
import "./style.css"

const Pokemons = () => {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon/"
        );

        const data = await response.json();

        setPokemons(data.results);
      } catch (error) {
        console.error("Ошибка:", error);
      }
    };

    fetchPokemons();
  }, []);

  console.log(pokemons);

  return (
  <>
    {pokemons.map((pokemon) => {
      const id = pokemon.url.split("/").filter(Boolean).pop();

      return (
          <div className="pocemon_container">
          <div key={pokemon.name}>
            <div className="pocemon_block">
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                alt={pokemon.name}
              />
              <p>{pokemon.name}</p>
            </div>
          </div>
          </div>
      );
    })}
  </>
);
};

export default Pokemons;