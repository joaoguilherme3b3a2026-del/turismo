import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ContatoScreen() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');

  const enviarMensagem = () => {
    Alert.alert(
      'Mensagem enviada',
      'Obrigado pelo contato! Retornaremos em breve.'
    );

    setNome('');
    setEmail('');
    setMensagem('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.subtitle}>
          ENTRE EM CONTATO
        </Text>

        <Text style={styles.title}>
          Fale Conosco
        </Text>

        <Text style={styles.description}>
          Tem alguma dúvida, sugestão ou deseja compartilhar uma experiência de viagem?
          Envie sua mensagem.
        </Text>

        <TextInput
          placeholder="Seu nome"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={nome}
          onChangeText={setNome}
        />

        <TextInput
          placeholder="Seu e-mail"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Sua mensagem"
          placeholderTextColor="#94A3B8"
          style={[styles.input, styles.textArea]}
          multiline
          value={mensagem}
          onChangeText={setMensagem}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={enviarMensagem}
        >
          <Text style={styles.buttonText}>
            Enviar Mensagem
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  card: {
    width: '100%',
    maxWidth: 700,
    backgroundColor: '#1E293B',
    borderRadius: 25,
    padding: 30,
  },

  subtitle: {
    color: '#F59E0B',
    letterSpacing: 3,
    fontSize: 14,
    marginBottom: 10,
    fontWeight: '600',
  },

  title: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  description: {
    color: '#CBD5E1',
    fontSize: 16,
    lineHeight: 26,
    marginBottom: 30,
  },

  input: {
    backgroundColor: '#334155',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 15,
    marginBottom: 15,
    fontSize: 16,
  },

  textArea: {
    height: 140,
    textAlignVertical: 'top',
  },

  button: {
    backgroundColor: '#F59E0B',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 17,
  },
});