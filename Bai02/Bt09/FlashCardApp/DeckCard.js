
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function DeckCard({ deck, onPress }) {
  let cardColor = '#FFF0C2';
  let borderColor = '#F0B429';

  if (deck.id === 'fruits') {
    cardColor = '#FFE1E8';
    borderColor = '#F28BA5';
  }

  if (deck.id === 'objects') {
    cardColor = '#DCEEFF';
    borderColor = '#70B5E8';
  }

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: cardColor,
          borderColor: borderColor,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.icon}>{deck.icon}</Text>

      <View style={styles.info}>
        <Text style={styles.title}>{deck.title}</Text>

        <Text style={styles.description}>
          {deck.description}
        </Text>

        <Text style={styles.count}>
          {deck.words.length} từ vựng
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    marginBottom: 15,
    borderRadius: 15,
    borderWidth: 1.5,
  },
  icon: {
    fontSize: 45,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222222',
  },
  description: {
    color: '#555555',
    marginTop: 5,
  },
  count: {
    color: '#16834A',
    marginTop: 5,
    fontWeight: 'bold',
  },
  arrow: {
    fontSize: 30,
    color: '#16834A',
  },
});
