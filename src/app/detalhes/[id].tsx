import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
  
  import { useLocalSearchParams } from 'expo-router';
  
  import { lugares } from './../data/lugares';
  
  export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
  
    const lugar = lugares.find(
      (item) => item.id === id
    );
  
    if (!lugar) {
      return (
        <View style={styles.container}>
          <Text>Lugar não encontrado.</Text>
        </View>
      );
    }
  
    return (
      <ScrollView style={styles.container}>
        <Image
          source={{ uri: lugar.imagem }}
          style={styles.image}
        />
  
        <View style={styles.content}>
          <Text style={styles.title}>
            {lugar.nome}
          </Text>
  
          <Text style={styles.city}>
            {lugar.cidade}
          </Text>
  
          <Text style={styles.description}>
            {lugar.descricao}
          </Text>
        </View>
      </ScrollView>
    );
  }
  
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },

  image: {
    width: '100%',
    height: 350,
  },

  content: {
    padding: 25,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  city: {
    fontSize: 18,
    color: '#0E7490',
    marginBottom: 20,
    fontWeight: '600',
  },

  description: {
    fontSize: 18,
    lineHeight: 32,
    color: '#334155',
  },
});