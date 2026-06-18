import React, { useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useLocalSearchParams } from 'expo-router';
import { lugares } from './../data/lugares';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();

  const [modalVisible, setModalVisible] = useState(false);

  const lugar = lugares.find(
    (item) => item.id === id
  );

  if (!lugar) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>
          Lugar não encontrado.
        </Text>
      </View>
    );
  }

  const mensagemCompartilhamento = `🌎 ${lugar.nome}

📍 ${lugar.cidade}

${lugar.descricao}

✈️ Descubra este destino incrível no Voyara!`;

  const compartilharLugar = async () => {
    try {
      await Share.share({
        message: mensagemCompartilhamento,
      });
    } catch (error: any) {
      Alert.alert(
        'Erro ao compartilhar',
        error.message
      );
    }
  };

  return (
    <>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={{ uri: lugar.imagem }}
          style={styles.image}
        />

        <View style={styles.content}>
          <Text style={styles.title}>
            {lugar.nome}
          </Text>

          <Text style={styles.city}>
            📍 {lugar.cidade}
          </Text>

          <Text style={styles.description}>
            {lugar.descricao}
          </Text>

          <TouchableOpacity
            style={styles.shareButton}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.shareButtonText}>
              Compartilhar Destino
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Image
              source={{ uri: lugar.imagem }}
              style={styles.modalImage}
            />

            <Text style={styles.modalTitle}>
              Compartilhar Destino
            </Text>

            <Text style={styles.modalSubtitle}>
              Veja exatamente o que será enviado:
            </Text>

            <ScrollView
              style={styles.previewBox}
              showsVerticalScrollIndicator={true}
            >
            <Text style={styles.previewText}>
              {mensagemCompartilhamento}
            </Text>
            </ScrollView>

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={async () => {
                setModalVisible(false);
                await compartilharLugar();
              }}
            >
              <Text style={styles.confirmButtonText}>
                Compartilhar Agora
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                setModalVisible(false)
              }
            >
              <Text style={styles.cancelButton}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071226',
  },

  image: {
    width: '100%',
    height: 380,
  },

  content: {
    padding: 25,
  },

  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },

  city: {
    fontSize: 18,
    color: '#F59E0B',
    marginBottom: 25,
    fontWeight: '600',
  },

  description: {
    color: '#CBD5E1',
    fontSize: 18,
    lineHeight: 34,
    textAlign: 'justify',
  },

  shareButton: {
    backgroundColor: '#F59E0B',
    marginTop: 35,
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#F59E0B',
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },

  shareButtonText: {
    color: '#000',
    fontSize: 17,
    fontWeight: 'bold',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modalContainer: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: '#111827',
    borderRadius: 25,
    padding: 20,
  },

  modalImage: {
    width: '100%',
    height: 180,
    borderRadius: 15,
    marginBottom: 20,
  },

  modalTitle: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 5,
  },

  modalSubtitle: {
    color: '#94A3B8',
    marginBottom: 20,
  },

  previewBox: {
    backgroundColor: '#1E293B',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    maxHeight: 300,
  },
  previewText: {
    color: '#CBD5E1',
    lineHeight: 24,
  },

  confirmButton: {
    backgroundColor: '#F59E0B',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  confirmButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },

  cancelButton: {
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 15,
    fontSize: 15,
  },

  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#071226',
  },

  notFoundText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
});