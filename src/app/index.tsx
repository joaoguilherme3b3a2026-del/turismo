import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { router } from 'expo-router';

import Header from './components/Header';
import Footer from './components/Footer';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Header />

      <View style={styles.content}>
        <Text style={styles.title}>
          Bem-vindo ao Turismo App
        </Text>

        <Text style={styles.text}>
          Explore os melhores lugares turísticos do mundo.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/lugares')}
        >
          <Text style={styles.buttonText}>
            Ver Lugares
          </Text>
        </TouchableOpacity>
      </View>

      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  text: {
    fontSize: 18,
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#0E7490',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});