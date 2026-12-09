
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function StudentForm({
  classes,
  initial,
  onSave,
  onCancel
}) {
  const [code, setCode] = useState('');
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [score, setScore] = useState('');
  const [classId, setClassId] = useState('');

  useEffect(() => {
    setCode(initial?.code || '');
    setFullname(initial?.fullname || '');
    setEmail(initial?.email || '');
    setPhone(initial?.phone || '');

    setScore(
      initial ? String(initial.score) : ''
    );

    setClassId(
      initial
        ? String(initial.class_id)
        : (classes[0] ? String(classes[0].id) : '')
    );
  }, [initial, classes]);

  const submit = () => {
    onSave({
      code,
      fullname,
      email,
      phone,
      score,
      class_id: classId
    });
  };

  return (
    <ScrollView
      style={styles.wrap}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>
        {initial ? 'Cập nhật sinh viên' : 'Thêm sinh viên mới'}
      </Text>

      <Text style={styles.label}>Mã sinh viên</Text>
      <TextInput
        style={styles.input}
        value={code}
        onChangeText={setCode}
        placeholder="VD: SV022"
        autoCapitalize="characters"
      />

      <Text style={styles.label}>Họ và tên</Text>
      <TextInput
        style={styles.input}
        value={fullname}
        onChangeText={setFullname}
        placeholder="Nhập họ tên"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="example@gmail.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Số điện thoại</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        placeholder="Nhập số điện thoại"
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Điểm (0 - 10)</Text>
      <TextInput
        style={styles.input}
        value={score}
        onChangeText={setScore}
        placeholder="VD: 8.5"
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Chọn lớp</Text>

      <View style={styles.classList}>
        {classes.map(c => (
          <TouchableOpacity
            key={c.id}
            onPress={() => setClassId(String(c.id))}
            style={[
              styles.classChoice,
              classId === String(c.id) && styles.selected
            ]}
          >
            <Text
              style={[
                styles.classText,
                classId === String(c.id) && { color: '#fff' }
              ]}
            >
              {c.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.save}
          onPress={submit}
        >
          <Text style={styles.btnText}>
            Lưu sinh viên
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancel}
          onPress={onCancel}
        >
          <Text style={styles.cancelText}>Hủy</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    maxHeight: 560
  },

  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#17324D',
    marginBottom: 12
  },

  label: {
    fontWeight: '600',
    color: '#475569',
    marginTop: 9,
    marginBottom: 5
  },

  input: {
    borderWidth: 1,
    borderColor: '#D7E0EA',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#FAFCFE'
  },

  classList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7
  },

  classChoice: {
    padding: 9,
    borderRadius: 8,
    backgroundColor: '#EAF0F6'
  },

  selected: {
    backgroundColor: '#2878C8'
  },

  classText: {
    color: '#35516B',
    fontSize: 12,
    fontWeight: '600'
  },

  buttons: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 18,
    marginBottom: 12
  },

  save: {
    backgroundColor: '#087E62',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center'
  },

  cancel: {
    backgroundColor: '#E8EDF2',
    padding: 12,
    borderRadius: 8
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  cancelText: {
    color: '#475569',
    fontWeight: 'bold'
  }
});
