import {
    ScrollView,
    View,
    Text,
    Image,
    StyleSheet,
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
      backgroundColor: '#fff',
    },
  
    image: {
      width: '100%',
      height: 300,
    },
  
    content: {
      padding: 20,
    },
  
    title: {
      fontSize: 30,
      fontWeight: 'bold',
      marginBottom: 10,
    },
  
    city: {
      fontSize: 20,
      color: '#64748b',
      marginBottom: 20,
    },
  
    description: {
      fontSize: 18,
      lineHeight: 28,
    },
  });