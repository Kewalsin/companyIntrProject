import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import UsersScreen from '../Screens/AllUserScreen';
import { View } from 'react-native';

const Tab = createBottomTabNavigator();

const BottomTab = () => {
 
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  return (
    <Tab.Navigator
    screenOptions={{
      
        tabBarIconStyle: { display: 'none' }, 
        tabBarLabelStyle: { fontSize: 14, marginBottom: 0 }, 
        tabBarStyle: { height: 60, paddingTop: 10  }, 
      }}>
      <Tab.Screen name="All Users"
     options={{
    tabBarIcon: () => <View style={{ width: 30, height: 30 }} />, 
    tabBarLabel: '👤 Users', 
  }} >
        {() => (
          <UsersScreen
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            showOnlyFavorites={false}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Favorites"
      options={{
    tabBarIcon: () => <View style={{ width: 0, height: 0 }} />, 
    tabBarLabel: '⭐ Favorites',
  }}>
        {() => (
          <UsersScreen
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            showOnlyFavorites={true}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
};


export default BottomTab;
