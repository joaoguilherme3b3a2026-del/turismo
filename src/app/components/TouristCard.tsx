import {
    TouchableOpacity,
    ImageBackground,
    Text,
    View,
    StyleSheet,
  } from 'react-native';
  
  type Props = {
    nome: string;
    cidade: string;
    imagem: string;
    onPress: () => void;
  };
  
  export default function TouristCard({
    nome,
    cidade,
    imagem,
    onPress,
  }: Props) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
      >
        <ImageBackground
          source={{ uri: imagem }}
          style={styles.image}
          imageStyle={{ borderRadius: 15 }}
        >
          <View style={styles.overlay}>
            <Text style={styles.nome}>
              {nome}
            </Text>
  
            <Text style={styles.cidade}>
              {cidade}
            </Text>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  }
  
  const styles = StyleSheet.create({
    card: {
      marginBottom: 20,
    },
  
    image: {
      height: 220,
      justifyContent: 'flex-end',
    },
  
    overlay: {
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: 15,
      borderBottomLeftRadius: 15,
      borderBottomRightRadius: 15,
    },
  
    nome: {
      color: '#fff',
      fontSize: 24,
      fontWeight: 'bold',
    },
  
    cidade: {
      color: '#fff',
      fontSize: 16,
    },
  });