import { useEffect, useState } from 'react';
import './App.css';
import { getAllPokemon, getPokemon } from './utils/pokemon.js';
import Card from "./components/Card/Card.js"
import Navbar from './components/Navbar/Navbar.js';
import SearchPokemon from './components/SearchPokemon/SearchPokemon.js';

function App() {
  const initialURl = "https://pokeapi.co/api/v2/pokemon";
  const [loading, setLoading] = useState(true);
  const [pokemonData, setPokemonData] = useState([]);
  const [nextUrl, setNextUrl] = useState("");
  const [prevUrl, setPrevUrl] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [filteredPokemon, setFilteredPokemon] = useState([]); 

  useEffect(() => {
    const fetchPokemonData = async () => {
      // 全てのポケモンデータを取得
      let res = await getAllPokemon(initialURl);
      // 各ポケモンの詳細なデータを取得
      loadPokemon(res.results);
      setNextUrl(res.next);
      setPrevUrl(res.previous);
      setLoading(false);
    };
    fetchPokemonData();
  }, []);

  const loadPokemon = async ( data ) => {
    let _pokemonData = await Promise.all(
      data.map((pokemon) => {
        let pokemnoRecord = getPokemon(pokemon.url);
        return pokemnoRecord;
      })
    );
    setPokemonData(_pokemonData);
    setFilteredPokemon(_pokemonData);
  };

  const handleSearchPokemon = (keyword) => {
    const trimmed = keyword.trim();
    if (trimmed === "") {
      setFilteredPokemon(pokemonData);
      return;
    }
    const lower = keyword.toLowerCase();
    const result = pokemonData.filter(p =>
      p.name?.toLowerCase().includes(lower)
    );
    setFilteredPokemon(result);
  };

  console.log(pokemonData);

  const handleNextPage = async () => {
    setLoading(true);
    let data = await getAllPokemon(nextUrl);
    await loadPokemon(data.results);
    setNextUrl(data.next);
    setPrevUrl(data.previous);
    setLoading(false);
  };

  const handlePrevPage = async () => {
    if(!prevUrl){
      return;
    }
    setLoading(true);
    let data = await getAllPokemon(prevUrl);
    await loadPokemon(data.results);
    setNextUrl(data.next);
    setPrevUrl(data.previous);
    setLoading(false);
  };

  return (
  <>
    <Navbar
      onSearchClick={() => setShowSearch(true)}
      showSearch={showSearch}
      onCloseSearch={() => setShowSearch(false)}
      onSearchPokemon={handleSearchPokemon}
    />

    <div className='App'>
    {loading ? (
      <h1>ロード中・・・</h1>
    ) : (
      <>
        <div className='pockemonCardContainer'>
          {filteredPokemon.map((pokemon, i) => (
            <Card key={i} pokemon={pokemon}/>
          ))}
        </div>
        <div className='btn'>
          <button onClick={handlePrevPage}>前へ</button>
          <button onClick={handleNextPage}>次へ</button>
        </div>
      </>
    )
    }
  </div>
  </>
  )
}

export default App;