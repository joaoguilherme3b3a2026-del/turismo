import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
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
        imageStyle={styles.imageRadius}
      >
        <View style={styles.overlay}>
          <Text style={styles.nome}>
            {nome}
          </Text>

          <Text style={styles.cidade}>
            {cidade}
          </Text>

          <Text style={styles.link}>
            Ver detalhes →
          </Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 25,
    borderRadius: 20,
    overflow: 'hidden',
  },

  image: {
    height: 320,
    justifyContent: 'flex-end',
  },

  imageRadius: {
    borderRadius: 20,
  },

  overlay: {
    backgroundColor: 'rgba(15,23,42,0.75)',
    padding: 20,
  },

  nome: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
  },

  cidade: {
    color: '#fff',
    marginTop: 5,
    fontSize: 16,
  },

  link: {
    color: '#F59E0B',
    marginTop: 10,
    fontWeight: 'bold',
  },
});