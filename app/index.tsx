import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

interface Pokemon {
  name: string;
  url: string;
}

interface PokemonCardProps {
  name: string;
  url: string;
}

function PokemonCard({ name, url }: PokemonCardProps) {
  const id = url.split("/").filter(Boolean).pop();

  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <View style={styles.card}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <Text style={styles.name}>{name}</Text>
    </View>
  );
}

export default function Index() {
  const [results, setResults] = useState<Pokemon[]>([]);

  useEffect(() => {
    console.log("Entre en la pantalla de inicio");
    getPokemons();
  }, []);

  const getPokemons = async () => {
    try {
      const url = "https://pokeapi.co/api/v2/pokemon?limit=100&offset=0";

      const response = await fetch(url);
      const data = await response.json();

      console.log(data.results);

      setResults(data.results);
    } catch (error) {
      console.log("Error al obtener Pokémon:", error);
    }
  };

  return (
    <ScrollView>
      <View>
        {results.map((pokemon) => (
          <PokemonCard
            key={pokemon.name}
            name={pokemon.name}
            url={pokemon.url}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    padding: 10,
    margin: 10,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#ccc",
  },
  image: {
    width: 100,
    height: 100,
  },
  name: {
    marginTop: 5,
    fontSize: 16,
    textTransform: "capitalize",
  },
});
