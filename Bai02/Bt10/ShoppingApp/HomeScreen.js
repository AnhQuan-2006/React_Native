
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { useSelector } from 'react-redux';

import ProductCard from '../components/ProductCard';
import products from '../data/products';

export default function HomeScreen({ navigation }) {
  const items = useSelector(state => state.cart.items);

  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#F1F6F3',
      }}
      contentContainerStyle={{
        paddingBottom: 20,
      }}
    >

      {/* Header ShoppingApp */}
      <View style={{
        backgroundColor: '#198754',
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <View>
          <Text style={{
            fontSize: 23,
            fontWeight: 'bold',
            color: 'white',
          }}>
            ShoppingApp
          </Text>

          <Text style={{
            fontSize: 14,
            color: 'white',
          }}>
            Nhà hàng món ngon mỗi ngày
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('Cart')}
          style={{
            padding: 8,
          }}
        >
          <Text style={{ fontSize: 27 }}>
            🛒
          </Text>

          <View style={{
            position: 'absolute',
            top: 0,
            right: 0,
            backgroundColor: 'red',
            width: 20,
            height: 20,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Text style={{
              color: 'white',
              fontSize: 12,
              fontWeight: 'bold',
            }}>
              {totalQuantity}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Tiêu đề thực đơn */}
      <Text style={{
        fontSize: 22,
        fontWeight: 'bold',
        color: '#222',
        paddingHorizontal: 12,
        paddingTop: 15,
        paddingBottom: 10,
      }}>
        🍽️ THỰC ĐƠN NHÀ HÀNG
      </Text>

      {/* Danh sách món ăn */}
      <View style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingTop: 5,
      }}>
        {products.map((item, index) => (
          <ProductCard
            key={item.id || index}
            product={item}
            onPress={() => navigation.navigate('Detail', {
              product: item,
            })}
          />
        ))}
      </View>

    </ScrollView>
  );
}
