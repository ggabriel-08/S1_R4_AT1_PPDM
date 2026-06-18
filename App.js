import { useEffect, useState } from "react";

import { View, Text, FlatList, StyleSheet, Image } from "react-native";

import axios from "axios";

const pokemonCor = {
  grass: "#78C850",
  fire: "#F08030",
  water: "#6890F0",
  electric: "#F8D030",
  psychic: "#F85888",
  ice: "#98D8D8",
  dragon: "#7038F8",
  dark: "#705848",
  fairy: "#EE99AC",
  normal: "#A8A878",
  fighting: "#C03028",
  flying: "#A890F0",
  poison: "#A040A0",
  ground: "#E0C068",
  rock: "#B8A038",
  bug: "#A8B820",
  ghost: "#705898",
  steel: "#B8B8D0",
};

const pokemonCorTipo = {
  grass: "#3FA129",
  fire: "#E25822",
  water: "#2563EB",
  electric: "#FACC15",
  psychic: "#E11D48",
  ice: "#06B6D4",
  dragon: "#5B21B6",
  dark: "#3F3F46",
  fairy: "#EC4899",
  normal: "#78716C",
  fighting: "#B91C1C",
  flying: "#6366F1",
  poison: "#7E22CE",
  ground: "#A16207",
  rock: "#92400E",
  bug: "#65A30D",
  ghost: "#4338CA",
  steel: "#475569",
};
export default function App() {
  const [pokemon, setPokemon] = useState([]);

  async function fetchPokemon() {
    try {
      const response = await axios.get(
        "https://pokeapi.co/api/v2/pokemon?limit=20",
      );

      const pokemonDetails = await Promise.all(
        response.data.results.map(async (pokemon) => {
          const detailResponse = await axios.get(pokemon.url);

          console.log(detailResponse);

          return {
            id: detailResponse.data.id,
            name: detailResponse.data.name,
            types: detailResponse.data.types.map((type) => type.type.name),
            typesColor: pokemonCorTipo[detailResponse.data.types[0].type.name],
            color: pokemonCor[detailResponse.data.types[0].type.name],

            image:
              detailResponse.data.sprites.versions["generation-v"][
                "black-white"
              ].animated.front_default,
          };
        }),
      );

      setPokemon(pokemonDetails);
    } catch (error) {
      console.log("Erro ao buscar pokemon!");
    }
  }

  // executa apenas uma vez ao montar o componente
  useEffect(() => {
    fetchPokemon();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>LISTA DE POKEMON!</Text>
      <FlatList
        data={pokemon}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: item.color }]}>
            <Image source={{ uri: item.image }} style={styles.imagem} />

            
            <View style ={styles.direita}>

              <Text style={styles.nome}>
                #{item.id} - {item.name}
              </Text>
              
              <View style={[styles.tipo, {backgroundColor: item.typesColor }]}>
                <Text>{item.types.join(" / ")}</Text>
              </View>

            </View>
           


          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2A75BB",
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#eee",
  },

  card: {
    width: 550,
    height: 150,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#e8f138ff",
    marginVertical: 10,
    shadowOffset: { width: 0, height: 3 }, 
    shadowOpacity: 0.5, 
    shadowRadius: 10, 
    elevation: 5, 
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 20
  },

  nome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#eee"
  },

  imagem: {
    width: 96,
    height: 96,
    alignSelf: "center",
    flexDirection: "row"
  },

  tipo: {
    width: 150,
    padding: 2,
    color: "#eee",
    borderRadius: 30,
    borderWidth: 0.2,
    borderBottomWidth: 2,
    shadowOpacity: 0.5, 
    shadowRadius: 3, 
    alignItems: "center",
  },

  direita: {
    justifyContent: "center",
    alignContent: "center",
    gap: 10,
  }
});
