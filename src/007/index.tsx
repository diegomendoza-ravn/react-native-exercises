import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  Alert,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

export const Exercise007 = () => {
  const submit = () => {
    // TODO: Submit form logic
    const email = 'email';
    const password = 'password';
    const terms = true;
    const newsletter = false;

    Alert.alert(
      'Success',
      `Email: ${email}, Password: ${password}, Terms: ${terms}, Newsletter: ${newsletter}`,
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
        <View style={styles.container}>
          <Text style={styles.title}>Register</Text>

          <View style={styles.fieldContainer}>
            <Text>Email</Text>
            <TextInput style={styles.input} />
            <Text style={styles.errorMessage}>{null}</Text>
          </View>

          <View style={styles.fieldContainer}>
            <Text>Password</Text>
            <TextInput placeholder="password" style={styles.input} />
            <Text style={styles.errorMessage}>{null}</Text>
          </View>

          <View style={styles.fieldContainer}>
            <Text>I agree to the terms and conditions</Text>
            <Switch value={true} />
            <Text style={styles.errorMessage}>{null}</Text>
          </View>

          <View style={styles.fieldContainer}>
            <Text>Receive newsletter</Text>
            <Switch value={true} />
          </View>

          <Pressable onPress={submit} style={styles.button}>
            <Text>Submit</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 16,
    padding: 16,
    flexDirection: 'column',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  fieldContainer: {
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  errorMessage: {
    color: 'red',
    fontSize: 12,
  },
  button: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#F2F2F2',
  },
});
