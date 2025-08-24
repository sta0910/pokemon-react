
// useEffect用
// export const getAllPokemon = (url) => {
//     return new Promise((resolve, reject) => {
//         fetch(url)
//             .then((res) => res.json())
//             .then((data) => resolve(data));
//     });
// };
//useSWR用
export async function fetchPokemonData(url) {
    return fetch(url)
        .then((res) => res.json())
}


export const loadPokemon = async (data) => {
    let _pokemonData = await Promise.all(
        data.map((pokemon) => {
            return fetchPokemonData(pokemon.url); // ここでフェッチ
        })
    );
    return _pokemonData;
};


