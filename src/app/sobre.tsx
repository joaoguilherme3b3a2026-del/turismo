import { useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SobreScreen() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.subtitle}>
          SOBRE O PROJETO
        </Text>

        <Text style={styles.title}>
          Voyara
        </Text>

        <Text style={styles.description}>
          Este aplicativo foi desenvolvido utilizando React Native e Expo Router,
          com o objetivo de apresentar destinos turísticos famosos de forma moderna,
          organizada e intuitiva.
        </Text>

        <Text style={styles.description}>
          O projeto utiliza navegação entre telas, componentes reutilizáveis,
          FlatList, ScrollView, formulário de contato e modal informativo.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.buttonText}>
            Saiba Mais
          </Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              Tecnologias Utilizadas
            </Text>

            <Text style={styles.modalText}>
              • React Native
            </Text>

            <Text style={styles.modalText}>
              • Expo Router
            </Text>

            <Text style={styles.modalText}>
              • TypeScript
            </Text>

            <Text style={styles.modalText}>
              • Componentização
            </Text>

            <Text style={styles.modalText}>
              • Navegação dinâmica
            </Text>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>
                Fechar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  card: {
    backgroundColor: '#1E293B',
    borderRadius: 25,
    padding: 35,
    maxWidth: 800,
  },

  subtitle: {
    color: '#F59E0B',
    letterSpacing: 3,
    fontWeight: '600',
    marginBottom: 10,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  description: {
    color: '#CBD5E1',
    fontSize: 17,
    lineHeight: 30,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#F59E0B',
    padding: 18,
    borderRadius: 15,
    marginTop: 20,
    alignItems: 'center',
  },

  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 17,
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modalCard: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 30,
  },

  modalTitle: {
    color: '#F59E0B',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  modalText: {
    color: '#FFFFFF',
    fontSize: 18,
    marginBottom: 12,
  },

  closeButton: {
    backgroundColor: '#F59E0B',
    padding: 15,
    borderRadius: 12,
    marginTop: 25,
    alignItems: 'center',
  },

  closeButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});