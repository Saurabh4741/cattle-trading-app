import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function RegisterPage() {
  const theme = useTheme();

  return (
    <ScrollView
      contentContainerStyle={[styles.scrollView, { backgroundColor: theme.background }]}
      style={{ backgroundColor: theme.background }}>
      <ThemedView style={styles.container}>
        <ThemedText type="title">Register</ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.subtitle}>
          Create your account to start buying and selling cattle safely.
        </ThemedText>

        <View style={styles.form}>
          <ThemedText type="smallBold">Full Name</ThemedText>
          <TextInput
            style={[styles.input, { color: theme.text, backgroundColor: theme.backgroundElement }]}
            placeholder="Your full name"
            placeholderTextColor={theme.textSecondary}
          />

          <ThemedText type="smallBold">Email</ThemedText>
          <TextInput
            style={[styles.input, { color: theme.text, backgroundColor: theme.backgroundElement }]}
            placeholder="you@example.com"
            placeholderTextColor={theme.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <ThemedText type="smallBold">Password</ThemedText>
          <TextInput
            style={[styles.input, { color: theme.text, backgroundColor: theme.backgroundElement }]}
            placeholder="Create a password"
            placeholderTextColor={theme.textSecondary}
            secureTextEntry
          />

          <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
            <ThemedText type="linkPrimary">Create Account</ThemedText>
          </Pressable>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.six,
    paddingBottom: BottomTabInset + Spacing.four,
  },
  container: {
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
    gap: Spacing.four,
  },
  subtitle: {
    maxWidth: 520,
  },
  form: {
    gap: Spacing.three,
    width: '100%',
  },
  input: {
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    fontSize: 16,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.four,
    borderRadius: Spacing.five,
    backgroundColor: '#3c87f7',
  },
  buttonPressed: {
    opacity: 0.8,
  },
});