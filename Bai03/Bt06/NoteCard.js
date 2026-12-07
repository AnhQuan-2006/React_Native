
import React, { useRef, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  PanResponder,
  Animated,
  Modal,
} from 'react-native';

export default function NoteCard({
  note,
  onEdit,
  onDelete,
  onToggleImportant,
  onCopy,
}) {
  const position = useRef(new Animated.ValueXY()).current;
  const [showDelete, setShowDelete] = useState(false);

  // Mở hộp thoại xác nhận xóa
  const confirmDelete = () => {
    setShowDelete(true);
  };

  // Thực hiện xóa ghi chú
  const handleDelete = () => {
    setShowDelete(false);

    if (typeof onDelete === 'function') {
      onDelete(note.id);
    } else {
      console.log('Không tìm thấy hàm onDelete');
    }
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 15 &&
        Math.abs(gesture.dx) > Math.abs(gesture.dy),

      onPanResponderMove: (_, gesture) => {
        position.setValue({
          x: gesture.dx,
          y: 0,
        });
      },

      onPanResponderRelease: (_, gesture) => {
        Animated.spring(position, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();

        if (gesture.dx < -90) {
          confirmDelete();
        } else if (gesture.dx > 90) {
          onToggleImportant(note.id);
        }
      },

      onPanResponderTerminate: () => {
        Animated.spring(position, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
      },
    })
  ).current;

  return (
    <>
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          {
            transform: [{ translateX: position.x }],
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onEdit(note)}
        >
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={1}>
              {note.title || 'Không có tiêu đề'}
            </Text>

            <Text style={styles.star}>
              {note.important ? '⭐' : ''}
            </Text>
          </View>

          <Text style={styles.content} numberOfLines={3}>
            {note.content}
          </Text>

          <View style={styles.footer}>
            <Text style={styles.category}>
              {note.category}
            </Text>

            <Text style={styles.date}>
              {note.date}
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onCopy(note)}>
            <Text style={styles.actionText}>📋 Sao chép</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => onEdit(note)}>
            <Text style={styles.actionText}>✏️ Sửa</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={confirmDelete}>
            <Text style={[styles.actionText, styles.delete]}>
              🗑 Xóa
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      <Modal
        visible={showDelete}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDelete(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>
              Xác nhận xóa
            </Text>

            <Text style={styles.dialogText}>
              Bạn có chắc chắn muốn xóa ghi chú này không?
            </Text>

            <View style={styles.dialogActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowDelete(false)}
              >
                <Text style={styles.cancelText}>Hủy</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleDelete}
              >
                <Text style={styles.confirmText}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#F0E6CF',
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#463D2F',
    flex: 1,
  },
  star: {
    marginLeft: 8,
  },
  content: {
    color: '#77716A',
    marginTop: 9,
    lineHeight: 21,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 13,
  },
  category: {
    color: '#B47A25',
    fontWeight: 'bold',
  },
  date: {
    color: '#AAA',
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#F1EDE5',
    paddingTop: 12,
  },
  actionText: {
    color: '#8B6B39',
    fontSize: 12,
    fontWeight: '600',
  },
  delete: {
    color: '#D9534F',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  dialog: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 22,
  },
  dialogTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#463D2F',
  },
  dialogText: {
    fontSize: 14,
    color: '#77716A',
    marginTop: 12,
    lineHeight: 21,
  },
  dialogActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 22,
    gap: 12,
  },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#F1EDE5',
  },
  cancelText: {
    color: '#65563D',
    fontWeight: 'bold',
  },
  confirmButton: {
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 8,
    backgroundColor: '#D9534F',
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
