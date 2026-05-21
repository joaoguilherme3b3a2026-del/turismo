import {
    View,
    Text,
    StyleSheet,
  } from 'react-native';
  
  export default function Footer() {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          © 2025 Turismo App
        </Text>
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      backgroundColor: '#0E7490',
      padding: 20,
      alignItems: 'center',
      marginTop: 20,
    },
  
    text: {
      color: '#fff',
    },
  });