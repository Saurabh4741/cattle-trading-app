import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface Animal {
  id: string;
  name: string;
  type: 'Cow' | 'Buffalo';
  breed: string;
  age: number;
  weight: number;
  price: number;
  location: string;
  description: string;
}

const cattleData: Animal[] = [
  {
    id: '1',
    name: 'Gauri',
    type: 'Cow',
    breed: 'Holstein Friesian',
    age: 4,
    weight: 550,
    price: 75000,
    location: 'Haryana',
    description: 'High milk-yielding dairy cow',
  },
  {
    id: '2',
    name: 'Rajesh',
    type: 'Buffalo',
    breed: 'Murrah',
    age: 5,
    weight: 650,
    price: 95000,
    location: 'Punjab',
    description: 'Strong working buffalo, excellent for farming',
  },
  {
    id: '3',
    name: 'Priya',
    type: 'Cow',
    breed: 'Gir',
    age: 3,
    weight: 480,
    price: 65000,
    location: 'Gujarat',
    description: 'Pure Gir breed, good milk production',
  },
  {
    id: '4',
    name: 'Vikram',
    type: 'Buffalo',
    breed: 'Nili-Ravi',
    age: 6,
    weight: 700,
    price: 110000,
    location: 'Uttar Pradesh',
    description: 'Premium breed buffalo with excellent genetics',
  },
  {
    id: '5',
    name: 'Sunita',
    type: 'Cow',
    breed: 'Jersey',
    age: 2,
    weight: 420,
    price: 55000,
    location: 'Rajasthan',
    description: 'Young jersey cow, ready for breeding',
  },
  {
    id: '6',
    name: 'Arjun',
    type: 'Buffalo',
    breed: 'Surti',
    age: 4,
    weight: 600,
    price: 85000,
    location: 'Maharashtra',
    description: 'Good quality buffalo for dairy or farm work',
  },
];

export default function TabTwoScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="subtitle">Cattle for Sale</ThemedText>
          <ThemedText style={styles.centerText} themeColor="textSecondary">
            Browse available cows and buffaloes from trusted farmers
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.listContainer}>
          {cattleData.map((animal) => (
            <ThemedView key={animal.id} type="backgroundElement" style={styles.animalCard}>
              <View style={styles.headerRow}>
                <ThemedText type="defaultSemiBold" style={styles.animalName}>
                  {animal.name}
                </ThemedText>
                <ThemedText
                  type="smallBold"
                  style={[
                    styles.typeTag,
                    {
                      color: animal.type === 'Cow' ? '#8B4513' : '#556B2F',
                    },
                  ]}>
                  {animal.type}
                </ThemedText>
              </View>

              <ThemedText type="small" style={styles.description}>
                {animal.description}
              </ThemedText>

              <View style={styles.detailsGrid}>
                <View style={styles.detailItem}>
                  <ThemedText type="small" themeColor="textSecondary">
                    Breed
                  </ThemedText>
                  <ThemedText type="defaultSemiBold">{animal.breed}</ThemedText>
                </View>

                <View style={styles.detailItem}>
                  <ThemedText type="small" themeColor="textSecondary">
                    Age
                  </ThemedText>
                  <ThemedText type="defaultSemiBold">{animal.age} years</ThemedText>
                </View>

                <View style={styles.detailItem}>
                  <ThemedText type="small" themeColor="textSecondary">
                    Weight
                  </ThemedText>
                  <ThemedText type="defaultSemiBold">{animal.weight} kg</ThemedText>
                </View>

                <View style={styles.detailItem}>
                  <ThemedText type="small" themeColor="textSecondary">
                    Location
                  </ThemedText>
                  <ThemedText type="defaultSemiBold">{animal.location}</ThemedText>
                </View>
              </View>

              <View style={styles.priceRow}>
                <ThemedText type="small" themeColor="textSecondary">
                  Price:
                </ThemedText>
                <ThemedText type="subtitle" style={styles.priceText}>
                  ₹{animal.price.toLocaleString()}
                </ThemedText>
              </View>
            </ThemedView>
          ))}
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.three,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  centerText: {
    textAlign: 'center',
  },
  listContainer: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
  },
  animalCard: {
    borderRadius: Spacing.three,
    padding: Spacing.four,
    marginLeft: Spacing.four,
    marginRight: Spacing.four,
    gap: Spacing.three,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  animalName: {
    flex: 1,
    fontSize: 18,
  },
  typeTag: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.two,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  description: {
    fontStyle: 'italic',
    lineHeight: 18,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
    marginVertical: Spacing.one,
  },
  detailItem: {
    flex: 1,
    minWidth: '45%',
    gap: Spacing.one,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.three,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  priceText: {
    color: '#2E7D32',
  },
});
