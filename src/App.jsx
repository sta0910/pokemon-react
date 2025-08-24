import useSWR from 'swr';
import './App.css';
import { fetchPokemonData, loadPokemon } from './utils/pokemon';
import { useEffect, useState } from 'react';
import Card from './components/Card/Card';
import Navbar from './components/Navbar/Navbar';


function App() {
  const [pokemonData, setPokemonData] = useState([]);
  const initialURL = "https://pokeapi.co/api/v2/pokemon";
  const [url, setUrl] = useState(initialURL);
  const { data, isLoading } = useSWR(url, fetchPokemonData);
  // if (data) console.log(data.results);

  //useSWRを使って段階的にfetchをしたかったけどうまくいかなかった為effectで実装
  useEffect(() => {
    if (data) {
      loadPokemon(data.results).then((results) => {
        setPokemonData(results);
      });
    }
  }, [data]);
  // console.log(pokemonData)

  const handlePrevPage = () => {
    if (data && data.previous) {
      setUrl(data.previous);
    }
  };
  const handleNextPage = () => {
    if (data && data.next) {
      setUrl(data.next);  // 次のURLをセットすると useSWR が自動で再フェッチ
      console.log(data)
    }
  };
  return (
    <>
      <Navbar />
      <div className='App'>
        {isLoading ? <p>Now Loading...</p> : <p>ポケモンデータを取得完了</p>}
        <div className='pokemonCardContainer'>
          {pokemonData.map((pokemon, index) => {
            return <Card pokemon={pokemon} key={index} />
          }
          )}
        </div>
        <div className="btn">
          <button onClick={handlePrevPage}>前へ</button>
          <button onClick={handleNextPage}>次へ</button>
        </div>
      </div>
    </>)
}

export default App;
