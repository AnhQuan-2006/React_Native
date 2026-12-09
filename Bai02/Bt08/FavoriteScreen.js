
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import TravelHeader from './TravelHeader';
import FavoriteCard from './FavoriteCard';

export default function FavoriteScreen({
  navigation,
  favorites = [],
  toggleFavorite,
  openDetail,
}) {
  return (
    <View style={styles.container}>
      <TravelHeader
        navigation={navigation}
        title="Địa điểm yêu thích"
      />

      <FlatList
        data={favorites}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator
        renderItem={({ item }) => (
          <FavoriteCard
            item={item}
            onPress={() => openDetail(item)}
            onRemove={() => toggleFavorite(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>❤️</Text>
            <Text style={styles.emptyTitle}>
              Chưa có địa điểm yêu thích
            </Text>
            <Text style={styles.emptyText}>
              Hãy khám phá và lưu những địa điểm du lịch
              mà bạn yêu thích nhé!
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8F8',
  },
  list: {
    padding: 16,
    flexGrow: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 42,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#087E8B',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    lineHeight: 22,
  },
});
