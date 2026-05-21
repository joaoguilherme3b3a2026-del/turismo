import {
    View,
    Text,
    StyleSheet,
  } from 'react-native';
  
  export default function Header() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>
          Turismo App
        </Text>
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      backgroundColor: '#0E7490',
      padding: 20,
      alignItems: 'center',
    },
  
    title: {
      color: '#fff',
      fontSize: 24,
      fontWeight: 'bold',
    },
  });