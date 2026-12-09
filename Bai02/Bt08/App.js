
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Text } from 'react-native';

import HomeScreen from './components/HomeScreen';
import FavoriteScreen from './components/FavoriteScreen';
import ProfileScreen from './components/ProfileScreen';
import DetailScreen from './components/DetailScreen';

import AboutScreen from './components/AboutScreen';
import SettingsScreen from './components/SettingsScreen';
import ContactScreen from './components/ContactScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function MainTabs({ favorites, toggleFavorite, openDetail }) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#087E8B',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: {
          height: 60,
          paddingBottom: 7,
          paddingTop: 5,
          backgroundColor: '#FFFFFF',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          title: 'Trang chủ',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text>,
        }}
      >
        {(props) => (
          <HomeScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Favorite"
        options={{
          title: 'Yêu thích',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>❤️</Text>,
        }}
      >
        {(props) => (
          <FavoriteScreen
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            openDetail={openDetail}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Cá nhân',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

function MainDrawer({ favorites, toggleFavorite, openDetail }) {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#087E8B',
      }}
    >
      <Drawer.Screen
        name="Trang chủ"
        options={{
          drawerLabel: 'Trang chủ',
          drawerIcon: () => <Text style={{ fontSize: 18 }}>🏠</Text>,
        }}
      >
        {(props) => (
          <MainTabs
            {...props}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            openDetail={openDetail}
          />
        )}
      </Drawer.Screen>

      <Drawer.Screen
        name="About"
        component={AboutScreen}
        options={{
          title: 'Giới thiệu',
          drawerLabel: 'Giới thiệu',
          drawerIcon: () => <Text style={{ fontSize: 18 }}>🌍</Text>,
        }}
      />

      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Cài đặt',
          drawerLabel: 'Cài đặt',
          drawerIcon: () => <Text style={{ fontSize: 18 }}>⚙️</Text>,
        }}
      />

      <Drawer.Screen
        name="Contact"
        component={ContactScreen}
        options={{
          title: 'Liên hệ',
          drawerLabel: 'Liên hệ',
          drawerIcon: () => <Text style={{ fontSize: 18 }}>📩</Text>,
        }}
      />
    </Drawer.Navigator>
  );
}

export default function App() {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (item) => {
    setFavorites((current) => {
      const exists = current.some((fav) => fav.id === item.id);

      if (exists) {
        return current.filter((fav) => fav.id !== item.id);
      }

      return [...current, item];
    });
  };

  const openDetail = (item) => {
    // Điều hướng tới Stack cha chứa màn hình Detail
    // Được truyền xuống từ App qua MainDrawer
    detailNavigation.navigate('Detail', { item });
  };

  let detailNavigation;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main">
          {(props) => {
            detailNavigation = props.navigation;

            return (
              <MainDrawer
                {...props}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                openDetail={(item) =>
                  props.navigation.navigate('Detail', { item })
                }
              />
            );
          }}
        </Stack.Screen>

        <Stack.Screen name="Detail">
          {(props) => (
            <DetailScreen
              {...props}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
