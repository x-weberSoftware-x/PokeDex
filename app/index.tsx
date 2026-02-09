import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[]
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  }
}

const colorsByType = {
  normal:   "#A8A77A",
  fire:     "#EE8130",
  water:    "#6390F0",
  electric: "#F7D02C",
  grass:    "#7AC74C",
  ice:      "#96D9D6",
  fighting: "#C22E28",
  poison:   "#A33EA1",
  ground:   "#E2BF65",
  flying:   "#A98FF3",
  psychic:  "#F95587",
  bug:      "#A6B91A",
  rock:     "#B6A136",
  ghost:    "#735797",
  dragon:   "#6F35FC",
  dark:     "#705746",
  steel:    "#B7B7CE",
  fairy:    "#D685AD"
}

export default function Index() {

  const [pokemon, setPokemon] = useState<Pokemon[]>([]);

  useEffect(() => {
    //fetch the pokemon
    fetchPokemon();
  },[]);

  async function fetchPokemon() {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/?limit=300");
      const data = await response.json();

      //fetch detailed info for each pokemon in parallel
      const detailedPokemon = await Promise.all(data.results.map(async (pokemon: any) => {
        const res = await fetch(pokemon.url);
        const details = await res.json();
        return {
          name: capitalizeFirstLetter(pokemon.name),
          image: details.sprites.front_default,
          imageBack: details.sprites.back_default,
          types: details.types,
        };
      }));

      setPokemon(detailedPokemon);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <ScrollView 
      contentContainerStyle={{
        gap: 16,
        padding: 16
      }}
    >
      {pokemon.map((pokemon) => (
        //navigate to the details page by clicking on the pokemon view
        <Link key={pokemon.name} 
          //@ts-ignore
          href={{ pathname:"./details/", params: { name: pokemon.name, backgroundColor: colorsByType[pokemon.types[0].type.name] } }}
        >
          <View style={{ 
            //set the background color based on the pokemon type using the colorsByType object
            //@ts-ignore
            backgroundColor: colorsByType[pokemon.types[0].type.name] + 50,
            padding: 20,
            borderRadius: 20
            }}
          >
            {/* display the pokemon name, type and image */}
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.type}>{pokemon.types[0].type.name}</Text>
            <View style={{ flexDirection: "row" }}>
              <Image  
                source={{ uri: pokemon.image }}
                style={{ width: 150, height: 150 }}
              />
              <Image  
                source={{ uri: pokemon.imageBack }}
                style={{ width: 150, height: 150 }}
              />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}

// helper function to capitalize the first letter
function capitalizeFirstLetter(str: string): string {
  return `${str.charAt(0).toUpperCase()}${str.slice(1)}`;
}

const styles = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center"
  },
  type: {
    fontSize: 20,
    fontWeight: "bold",
    color: "gray", 
    textAlign: "center"
  }
});