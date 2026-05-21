import {
    View,
    TextInput,
    TouchableOpacity,
    Text,
    StyleSheet,
    Alert,
  } from 'react-native';
  
  export default function ContactForm() {
    function handleSend() {
      Alert.alert(
        'Mensagem enviada!',
        'Obrigado pelo contato.'
      );
    }
  
    return (
      <View>
        <TextInput
          placeholder="Seu nome"
          style={styles.input}
        />
  
        <TextInput
          placeholder="Seu email"
          style={styles.input}
        />
  
        <TextInput
          placeholder="Mensagem"
          style={styles.textArea}
          multiline
        />
  
        <TouchableOpacity
          style={styles.button}
          onPress={handleSend}
        >
          <Text style={styles.buttonText}>
            Enviar
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    input: {
      backgroundColor: '#fff',
      padding: 15,
      borderRadius: 10,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: '#cbd5e1',
    },
  
    textArea: {
      backgroundColor: '#fff',
      padding: 15,
      borderRadius: 10,
      height: 120,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: '#cbd5e1',
      textAlignVertical: 'top',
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