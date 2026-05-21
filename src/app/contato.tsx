import {
    ScrollView,
    View,
    Text,
    StyleSheet,
  } from 'react-native';
  
  import ContactForm from './components/ContactForm';
  
  export default function ContatoScreen() {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>
            Entre em Contato
          </Text>
  
          <ContactForm />
        </View>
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
  });