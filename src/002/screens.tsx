import { Pressable, StyleSheet, Text, View } from 'react-native';

// Unauthenticated router screens

export const ResetPasswordScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Reset Password</Text>
    </View>
  );
};

// Login router screens

export const ConnectToDomainScreen = () => {
  const navigateToSignIn = () => {
    // TODO: Navigate to sign in
  };

  return (
    <View style={styles.container}>
      <Text>Connect to Domain</Text>

      <Pressable onPress={navigateToSignIn} style={styles.button}>
        <Text>Sign in</Text>
      </Pressable>
    </View>
  );
};

export const SignInScreen = () => {
  const navigateToSelectSite = () => {
    // TODO: Navigate to select site
  };

  const navigateToResetPassword = () => {
    // TODO: Navigate to reset password
  };

  return (
    <View style={styles.container}>
      <Text>Sign In</Text>

      <Pressable onPress={navigateToSelectSite} style={styles.button}>
        <Text>Select Site</Text>
      </Pressable>

      <Pressable onPress={navigateToResetPassword} style={styles.button}>
        <Text>Reset Password</Text>
      </Pressable>
    </View>
  );
};

export const SelectSiteScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Select Site</Text>
    </View>
  );
};

// Authenticated router screens

export const ActionsScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Actions</Text>
    </View>
  );
};

export const SettingsScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Settings</Text>
    </View>
  );
};

// Logs router screens

export const LogListScreen = () => {
  const navigateToLogDetails = () => {
    // TODO: Navigate to log details
  };

  return (
    <View style={styles.container}>
      <Text>Log List</Text>

      <Pressable onPress={navigateToLogDetails} style={styles.button}>
        <Text>Log Details</Text>
      </Pressable>
    </View>
  );
};

export const LogDetailsScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Log Details</Text>
    </View>
  );
};

// Assets router screens

export const AssetListScreen = () => {
  const navigateToAssetDetails = () => {
    // TODO: Navigate to asset details
  };

  return (
    <View style={styles.container}>
      <Text>Asset List</Text>

      <Pressable onPress={navigateToAssetDetails} style={styles.button}>
        <Text>Asset Details</Text>
      </Pressable>
    </View>
  );
};

export const AssetDetailsScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Asset Details</Text>
    </View>
  );
};

// Documents router screens

export const DocumentListScreen = () => {
  const navigateToDocumentDetails = () => {
    // TODO: Navigate to document details
  };

  return (
    <View style={styles.container}>
      <Text>Document List</Text>

      <Pressable onPress={navigateToDocumentDetails} style={styles.button}>
        <Text>Document Details</Text>
      </Pressable>
    </View>
  );
};

export const DocumentDetailsScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Document Details</Text>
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
