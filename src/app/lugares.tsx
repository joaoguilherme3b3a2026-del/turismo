import {
    View,
    FlatList,
    StyleSheet,
  } from 'react-native';
  
  import { router } from 'expo-router';
  
  import TouristCard from './components/TouristCard';
  
  import { lugares } from './data/lugares';
  
  export default function LugaresScreen() {
    return (
      <View style={styles.container}>
        <FlatList
          data={lugares}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouristCard
              nome={item.nome}
              cidade={item.cidade}
              imagem={item.imagem}
              onPress={() =>
                router.push(`/detalhes/${item.id}`)
              }
            />
          )}
        />
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 15,
      backgroundColor: '#f8fafc',
    },
  });