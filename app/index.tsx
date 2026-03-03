import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function Index() {
  const [results, setResults] = useState<any[]>([]);
  useEffect(() => {
    console.log("Entre en la pantalla de inicio");
    getPokemons();
  }, []);
  const getPokemons = async () => {
    const url = "https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0";
    const response = await fetch(url, {
      method: "GET",
    });
    console.log(response);
    const data = await response.json();
    console.log(data.results);
  };

  return (
    <View>
      {results.map((pokemon) => (
        <Text key={pokemon.name}>{pokemon.name}</Text>
      ))}
    </View>
  );
}
