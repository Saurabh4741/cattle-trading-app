import * as Device from 'expo-device';
import { router } from 'expo-router';
import { Platform, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          <AnimatedIcon />
          {/* <ThemedText type="title" style={styles.title}>
            Welcome to&nbsp;Gotha
          </ThemedText> */}
          <ThemedText type="title" style={styles.title}> 
            
            गोठा युगावर आपले स्वागत आहे
          </ThemedText>
          <Pressable style={styles.loginButton} onPress={() => router.push('/login')}>
            <ThemedText type="body" style={styles.loginButtonText}>
              Go to Login
            </ThemedText>
          </Pressable>
        </ThemedView>


        <ThemedView style={styles.aboutSection}>
          <ThemedText type="titleSmall" style={styles.aboutTitle}>
            About Us
          </ThemedText>
          <ThemedText type="body" style={styles.aboutText}>
            Gotha empowers farmers and traders with a trusted cattle trading platform.
            Cattle trading is vital for rural economies because it supports livelihoods,
            strengthens food supply chains, and helps farmers get fair value for their herds.
          </ThemedText>
        </ThemedView>
{/* 
        <ThemedView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title="Try editing"
            hint={<ThemedText type="code">src/app/index.tsx</ThemedText>}
          />
          <HintRow title="Dev tools" hint={getDevMenuHint()} />
          <HintRow
            title="Fresh start"
            hint={<ThemedText type="code">npm run reset-project</ThemedText>}
          />
        </ThemedView> */}

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  loginButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
  },
  loginButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  code: {
    textTransform: 'uppercase',
  },
  aboutSection: {
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
    gap: Spacing.two,
  },
  aboutTitle: {
    textAlign: 'center',
  },
  aboutText: {
    lineHeight: 22,
    textAlign: 'center',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
