
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import NoteCard from '../components/NoteCard';

export default function HomeScreen({
  notes = [],
  onAdd,
  onEdit,
  onDelete,
  onToggleImportant,
  onCopy,
}) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');

  const filteredNotes = notes.filter((note) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      (note.title || '').toLowerCase().includes(keyword) ||
      (note.content || '').toLowerCase().includes(keyword);

    const matchesCategory =
      category === 'Tất cả' ||
      (category === 'Quan trọng'
        ? note.important === true
        : note.category === category);

    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.smallTitle}>OFFLINE NOTE APP</Text>

        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.heading}>
              Ghi chú của tôi 📝
            </Text>

            <Text style={styles.subtitle}>
              Xin chào Nguyễn Anh Quân!
            </Text>
          </View>

          <View style={styles.countBox}>
            <Text style={styles.countNumber}>
              {notes.length}
            </Text>
            <Text style={styles.countText}>Ghi chú</Text>
          </View>
        </View>
      </View>

      <SearchBar
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.sectionTitle}>
        Danh mục ghi chú
      </Text>

      <CategoryFilter
        selected={category}
        onSelect={setCategory}
      />

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>
          Danh sách ghi chú
        </Text>

        <Text style={styles.noteCount}>
          {filteredNotes.length} ghi chú
        </Text>
      </View>

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleImportant={onToggleImportant}
            onCopy={onCopy}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Chưa có ghi chú nào.
          </Text>
        }
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAdd}
        activeOpacity={0.8}
      >
        <Text style={styles.addText}>
          + Tạo ghi chú mới
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9ED',
  },
  header: {
    backgroundColor: '#E9A438',
    paddingHorizontal: 18,
    paddingTop: 45,
    paddingBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 14,
  },
  smallTitle: {
    color: '#FFF4D9',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#FFF7E9',
    fontSize: 12,
    marginTop: 5,
  },
  countBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countNumber: {
    color: '#C58B28',
    fontSize: 19,
    fontWeight: 'bold',
  },
  countText: {
    color: '#777777',
    fontSize: 9,
  },
  sectionTitle: {
    color: '#514735',
    fontSize: 14,
    fontWeight: 'bold',
    marginHorizontal: 17,
    marginBottom: 8,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  noteCount: {
    color: '#999080',
    fontSize: 11,
    marginRight: 17,
    marginBottom: 8,
  },
  listContent: {
    paddingBottom: 85,
  },
  empty: {
    textAlign: 'center',
    color: '#999999',
    marginTop: 35,
  },
  addButton: {
    position: 'absolute',
    bottom: 12,
    left: 16,
    right: 16,
    backgroundColor: '#E9A438',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  addText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
