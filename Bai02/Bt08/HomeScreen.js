
import React, { useState } from 'react';
import {
  View, Text, Image, FlatList, StyleSheet,
} from 'react-native';

import destinations from './DestinationsCard';
import TravelHeader from './TravelHeader';
import DestinationCard from './DestinationCard';
import CategoryList from './CategoryList';

export default function HomeScreen({ navigation, favorites, toggleFavorite }) {
  const [category, setCategory] = useState('Tất cả');

  const filtered = category === 'Tất cả'
    ? destinations
    : destinations.filter((item) => item.category === category);

  return (
    <View style={styles.container}>
      <TravelHeader navigation={navigation} />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={true}
        ListHeaderComponent={
          <View>
            <Text style={styles.welcomeTitle}>Khám phá Việt Nam</Text>
            <Text style={styles.welcomeText}>
              Hành trình tuyệt vời bắt đầu từ đây!
            </Text>

            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000',
              }}
              style={styles.banner}
            />

            <Text style={styles.section}>Danh mục địa điểm</Text>
            <CategoryList selected={category} onSelect={setCategory} />

            <Text style={styles.section}>Điểm đến nổi bật</Text>
          </View>
        }
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            onPress={() => navigation.navigate('Detail', { item })}
            isFavorite={favorites.some((fav) => fav.id === item.id)}
            onFavorite={() => toggleFavorite(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Không có địa điểm trong danh mục này.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F8F8' },
  list: { padding: 16 },
  welcomeTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#183B3E',
  },
  welcomeText: { color: '#718184', marginTop: 5, marginBottom: 12 },
  banner: { width: '100%', height: 175, borderRadius: 15 },
  section: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#183B3E',
    marginTop: 20,
  },
  empty: { textAlign: 'center', color: '#777', marginTop: 25 },
});
