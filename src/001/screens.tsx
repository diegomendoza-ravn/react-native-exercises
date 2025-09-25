import { Pressable, StyleSheet, Text, View } from 'react-native';

// Navigation router screens

export const HomeScreen = () => {
  const navigateToAbout = () => {
    // TODO: Navigate to about
  };

  const navigateToApp = () => {
    // TODO: Navigate to app
  };

  return (
    <View style={styles.container}>
      <Text>Home</Text>

      <Pressable onPress={navigateToAbout} style={styles.button}>
        <Text>About</Text>
      </Pressable>

      <Pressable onPress={navigateToApp} style={styles.button}>
        <Text>App</Text>
      </Pressable>
    </View>
  );
};

export const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <Text>About</Text>
    </View>
  );
};

// App router screens

export const LogsScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Logs</Text>
    </View>
  );
};

export const AssetsScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Assets</Text>
    </View>
  );
};

export const DocumentsScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Documents</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 16,
    padding: 16,
    flexDirection: 'column',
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
