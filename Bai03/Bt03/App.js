import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  useWindowDimensions,
} from 'react-native';

import ProductCard from './components/ProductCard';

// Danh sách 6 sản phẩm

const products = [
  {
    id: '1',
    name: 'Áo sơ mi',
    description: 'Áo sơ mi thời trang, thanh lịch',
    price: '250.000đ',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600',
  },
  {
    id: '2',
    name: 'Đồng hồ đeo tay',
    description: 'Đồng hồ thiết kế sang trọng',
    price: '850.000đ',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
  },
  {
    id: '3',
    name: 'Điện thoại',
    description: 'Điện thoại thông minh hiện đại',
    price: '8.500.000đ',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
  },
  {
    id: '4',
    name: 'Máy tính',
    description: 'Máy tính xách tay tiện lợi',
    price: '15.000.000đ',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',
  },
  {
    id: '5',
    name: 'Ba lô',
    description: 'Ba lô phù hợp đi học, đi làm',
    price: '350.000đ',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
  },
  {
    id: '6',
    name: 'Mũ',
    description: 'Mũ thời trang năng động',
    price: '120.000đ',
    image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600',
  },
];


export default function App() {
  // Tự động lấy kích thước vùng hiển thị
  const { width, height } = useWindowDimensions();

  // Xác định chế độ màn hình
  const orientation = width > height ? 'Ngang' : 'Dọc';

  // Tự động thay đổi số cột
  let numColumns = 1;

  if (width >= 900) {
    numColumns = 3;
  } else if (width >= 600) {
    numColumns = 2;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          ỨNG DỤNG NHẬN DIỆN MÀN HÌNH
        </Text>

        <Text style={styles.subtitle}>
          ScreenApp
        </Text>

        <Text style={styles.student}>
          Nguyễn Anh Quân · Sinh viên
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>
          THÔNG TIN MÀN HÌNH
        </Text>

        <Text style={styles.infoText}>
          Chiều rộng: {Math.round(width)} px
        </Text>

        <Text style={styles.infoText}>
          Chiều cao: {Math.round(height)} px
        </Text>

        <Text style={styles.infoText}>
          Chế độ: {orientation}
        </Text>

        <Text style={styles.infoText}>
          Số cột hiển thị: {numColumns}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        DANH SÁCH SẢN PHẨM
      </Text>

      <FlatList
        key={numColumns}
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        renderItem={({ item }) => (
          <ProductCard product={item} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FA',
  },

  header: {
    backgroundColor: '#2563EB',
    padding: 20,
    paddingTop: 35,
    alignItems: 'center',
  },

  title: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: '#DBEAFE',
    fontSize: 16,
    marginTop: 6,
  },

  student: {
    color: '#FFFFFF',
    fontSize: 13,
    marginTop: 8,
  },

  info: {
    backgroundColor: '#FFFFFF',
    margin: 12,
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#2563EB',
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 8,
  },

  infoText: {
    fontSize: 14,
    color: '#374151',
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1F2937',
    marginHorizontal: 15,
    marginBottom: 5,
  },

  list: {
    paddingHorizontal: 8,
    paddingBottom: 20,
  },
});