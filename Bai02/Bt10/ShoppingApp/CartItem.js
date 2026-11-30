
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <View
      style={{
        backgroundColor: 'white',
        padding: 15,
        marginVertical: 7,
        borderRadius: 10,
        elevation: 2,
      }}
    >
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
      }}>
        <Image
          source={{ uri: item.image }}
          style={{
            width: 75,
            height: 75,
            borderRadius: 10,
            marginRight: 12,
          }}
          resizeMode="cover"
        />

        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: 'bold' }}>
            {item.name}
          </Text>

          <Text style={{
            color: '#198754',
            marginTop: 5,
          }}>
            {item.price.toLocaleString('vi-VN')} đ
          </Text>
        </View>

        <TouchableOpacity onPress={onRemove}>
          <Text style={{ color: 'red' }}>Xóa</Text>
        </TouchableOpacity>
      </View>

      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        justifyContent: 'space-between',
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity
            onPress={onDecrease}
            style={{
              backgroundColor: '#e5e5e5',
              paddingHorizontal: 12,
              paddingVertical: 5,
              borderRadius: 5,
            }}
          >
            <Text>-</Text>
          </TouchableOpacity>

          <Text style={{ marginHorizontal: 15 }}>
            {item.quantity}
          </Text>

          <TouchableOpacity
            onPress={onIncrease}
            style={{
              backgroundColor: '#198754',
              paddingHorizontal: 12,
              paddingVertical: 5,
              borderRadius: 5,
            }}
          >
            <Text style={{ color: 'white' }}>+</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ fontWeight: 'bold' }}>
          {(item.price * item.quantity).toLocaleString('vi-VN')} đ
        </Text>
      </View>
    </View>
  );
}
