import {
    ScrollView,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
  } from 'react-native';
  
  import { useState } from 'react';
  
  import ModalInfo from './components/ModalInfo';
  
  export default function SobreScreen() {
    const [visible, setVisible] =
      useState(false);
  
    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>
            Sobre o Aplicativo
          </Text>
  
          <Text style={styles.text}>
            Projeto desenvolvido com React Native e Expo.
          </Text>
  
          <TouchableOpacity
            style={styles.button}
            onPress={() => setVisible(true)}
          >
            <Text style={styles.buttonText}>
              Abrir Modal
            </Text>
          </TouchableOpacity>
        </View>
  
        <ModalInfo
          visible={visible}
          onClose={() => setVisible(false)}
        />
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
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 20,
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