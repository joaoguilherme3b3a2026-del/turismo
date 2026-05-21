import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
  } from 'react-native';
  
  type Props = {
    visible: boolean;
    onClose: () => void;
  };
  
  export default function ModalInfo({
    visible,
    onClose,
  }: Props) {
    return (
      <Modal
        visible={visible}
        transparent
        animationType="slide"
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.title}>
              Turismo App
            </Text>
  
            <Text style={styles.text}>
              Aplicativo desenvolvido em React Native.
            </Text>
  
            <TouchableOpacity
              style={styles.button}
              onPress={onClose}
            >
              <Text style={styles.buttonText}>
                Fechar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  }
  
  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
  
    modal: {
      width: '85%',
      backgroundColor: '#fff',
      padding: 25,
      borderRadius: 15,
    },
  
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 15,
    },
  
    text: {
      fontSize: 16,
      marginBottom: 20,
    },
  
    button: {
      backgroundColor: '#0E7490',
      padding: 12,
      borderRadius: 10,
      alignItems: 'center',
    },
  
    buttonText: {
      color: '#fff',
      fontWeight: 'bold',
    },
  });