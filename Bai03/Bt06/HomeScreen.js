
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';

export default function HomeScreen({
  notes,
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
      note.title.toLowerCase().includes(keyword) ||
      note.content.toLowerCase().includes(keyword);

    const matchesCategory =
      category === 'Tất cả' ||
      (category === 'Quan trọng'
        ? note.important
        : note.category === category);

    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.smallTitle}>
            OFFLINE NOTE APP
          </Text>

          <Text style={styles.heading}>
            Ghi chú của tôi 📝
          </Text>

          <Text style={styles.subtitle}>
            Xin chào Nguyễn Anh Quân!
          </Text>
        </View>

        <View style={styles.countBox}>
          <Text style={styles.count}>{notes.length}</Text>
          <Text style={styles.countLabel}>Ghi chú</Text>
        </View>
      </View>

      <View style={styles.body}>
        <SearchBar
          value={search}
          onChange={setSearch}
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

          <Text style={styles.total}>
            {filteredNotes.length} ghi chú
          </Text>
        </View>

        <ScrollView
          style={styles.list}
          showsVerticalScrollIndicator={false}
        >
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggleImportant={onToggleImportant}
                onCopy={onCopy}
              />
            ))
          ) : (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>📒</Text>

              <Text style={styles.emptyTitle}>
                Chưa có ghi chú nào
              </Text>

              <Text style={styles.emptyText}>
                Hãy tạo ghi chú đầu tiên của bạn nhé!
              </Text>
            </View>
          )}
        </ScrollView>
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAdd}
      >
        <Text style={styles.addText}>
          ＋ Tạo ghi chú mới
        </Text>
      </TouchableOpacity>

      <Text style={styles.hint}>
        ← Vuốt trái: Xóa | Vuốt phải: Quan trọng →
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9ED',
  },
  header: {
    backgroundColor: '#E5A13A',
    paddingTop: 48,
    paddingBottom: 25,
    paddingHorizontal: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  smallTitle: {
    color: '#FFF0D4',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  heading: {
    fontSize: 25,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 8,
  },
  subtitle: {
    color: '#FFF4DE',
    marginTop: 5,
    fontSize: 13,
  },
  countBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 12,
    alignItems: 'center',
    minWidth: 65,
  },
  count: {
    color: '#D58D23',
    fontSize: 23,
    fontWeight: 'bold',
  },
  countLabel: {
    color: '#8D795B',
    fontSize: 11,
  },
  body: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 18,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#554832',
    marginBottom: 12,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
  },
  total: {
    color: '#A58C64',
    fontSize: 12,
  },
  list: {
    flex: 1,
  },
  empty: {
    alignItems: 'center',
    marginTop: 65,
  },
  emptyIcon: {
    fontSize: 55,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#65563D',
    marginTop: 12,
  },
  emptyText: {
    color: '#A69A86',
    marginTop: 7,
  },
  addButton: {
    backgroundColor: '#E5A13A',
    marginHorizontal: 18,
    marginBottom: 8,
    padding: 16,
    borderRadius: 13,
    alignItems: 'center',
  },
  addText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  hint: {
    textAlign: 'center',
    color: '#A99B82',
    fontSize: 11,
    marginBottom: 8,
  },
});
