
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SettingRow({
  title,
  description,
  children,
  colors,
}) {
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.card },
      ]}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          {title}
        </Text>

        {description ? (
          <Text style={[styles.description, { color: colors.subText }]}>
            {description}
          </Text>
        ) : null}
      </View>

      <View style={styles.control}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
  },
  content: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 12,
    marginTop: 4,
  },
  control: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
