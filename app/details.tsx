import { useLocalSearchParams} from "expo-router/build/hooks";
import { useEffect, useState } from "react";
import { Image, StyleSheet, View, Text } from "react-native";

interface Pokemon {
  name: string;
  image: string;
  type: string;
  height: number;
  weight: number;
  number: number;
}

export default function Details() {
  const params = useLocalSearchParams();

  const [pokemon, setPokemon] = useState<Pokemon>();
  
  useEffect(() => {
    fetchPokemonByName(params.name as string);
  }, []);

  async function fetchPokemonByName(name: string){
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await response.json();
      console.log(data.sprites.front_default);
      const details = {
        name: capitalizeFirstLetter(data.name),
        image: data.sprites.front_default,
        type: data.types[0].type.name,
        // get the height in meters since it is in decameters in the API
        height: data.height / 10,
        // get the weight in kilograms since it is in decagrams in the API
        weight: data.weight / 10,
        number: data.id
      }
      setPokemon(details);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <View style={{ 
            //set the background color based on the pokemon type using the colorsByType object
            //@ts-ignore
            backgroundColor: params.backgroundColor + 50,
            height: "100%",
            
            }}
    >
      <Text style={styles.name}>{pokemon?.name}</Text>
      <Image
        source={{uri: pokemon?.image}} 
        style={{width: 150, height: 150, alignSelf: "center"}}
      />
      <Text style={styles.details}>No. {pokemon?.number}</Text>
      <Text style={styles.details}>Type: {pokemon?.type}</Text>
      <Text style={styles.details}>Height: {pokemon?.height} m</Text>
      <Text style={styles.details}>Weight: {pokemon?.weight} kg</Text>
    </View>
  );
}

// helper function to capitalize the first letter
function capitalizeFirstLetter(str: string): string {
  return `${str.charAt(0).toUpperCase()}${str.slice(1)}`;
}


const styles = StyleSheet.create({
  name: {
    paddingTop: 20,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center"
  },
  details: {
    fontSize: 20,
    fontWeight: "bold",
    color: "gray", 
    textAlign: "center"
  }
});