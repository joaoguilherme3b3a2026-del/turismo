import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { router } from 'expo-router';

const { height } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
      }}
      style={styles.container}
    >
      <View style={styles.overlay}>
        <Text style={styles.subtitle}>
          Voyara
        </Text>

        <Text style={styles.title}>
          Explore o Mundo
        </Text>

        <Text style={styles.description}>
          Descubra destinos incríveis e viva experiências inesquecíveis ao redor do planeta.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/lugares')}
        >
          <Text style={styles.buttonText}>
            Explorar Destinos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/contato')}
        >
          <Text style={styles.secondaryButtonText}>
            Contato
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/sobre')}
        >
          <Text style={styles.secondaryButtonText}>
            Sobre o Projeto
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  subtitle: {
    color: '#F59E0B',
    fontSize: 18,
    letterSpacing: 3,
    marginBottom: 15,
    fontWeight: '600',
  },

  title: {
    color: '#FFFFFF',
    fontSize: 60,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  description: {
    color: '#E2E8F0',
    textAlign: 'center',
    fontSize: 20,
    marginTop: 20,
    lineHeight: 32,
    maxWidth: 700,
  },

  button: {
    marginTop: 40,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 50,
    width: 280,
    alignItems: 'center',
  },

  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 18,
  },

  secondaryButton: {
    marginTop: 15,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 50,
    width: 280,
    alignItems: 'center',
  },

  secondaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 17,
  },
});