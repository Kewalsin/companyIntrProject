import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ImageBackground,
} from 'react-native';
import { fetchUsers } from '../UserData/UserApi';
const UsersScreen = ({ favorites, toggleFavorite, showOnlyFavorites }) => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const loadingRef = useRef(false);
  const onEndReachedCalledDuringMomentum = useRef(false);


useEffect(() => {
  loadUsers();
},[showOnlyFavorites,page]);



 const loadUsers = async () => {
  if (loadingRef.current) return;
  if (totalPages && page > totalPages) return;

  loadingRef.current = true;
  setLoading(true);

  try {
    const response = await fetchUsers(page);
    console.log('Mock API response:', response);
    setUsers(prev => [...prev, ...response.data]);
    setTotalPages(response.total_pages);
    setPage(prev => prev + 1);
  } catch (error) {
    console.log('Mock API error:', error);
  } finally {
    loadingRef.current = false;
    setLoading(false);
  }
};


  const filteredUsers = users
    .filter(u =>
      `${u.first_name} ${u.last_name}`.toLowerCase().includes(search.toLowerCase())
    )
    .filter(u => (showOnlyFavorites ? favorites.includes(u.id) : true));

  const getRows = (data) => {
    const rows = [];
    let i = 0;

    while (i < data.length) {
      rows.push([data[i]]);
      i++;

      if (i < data.length) {
        const nextRow = [];
        if (i < data.length) nextRow.push(data[i]);
        i++;
        if (i < data.length) nextRow.push(data[i]);
        i++;
        if (nextRow.length > 0) rows.push(nextRow);
      }
    }

    return rows;
  };

  const rows = getRows(filteredUsers);

  const renderRow = ({ item: rowItems }) => {
    if (rowItems.length === 1) {
      const item = rowItems[0];
      const isFav = favorites.includes(item.id);
      return (
        <View
          style={{
            width: '100%',
            minHeight: 100,
            flexDirection: 'row',
            padding: 10,
            marginBottom: 10,
            backgroundColor: '#fff',
            borderRadius: 8,
            alignItems: 'center',
          }}
        >
          <Image
            source={{ uri: item.avatar }}
            style={{ width: 40, height: 40, borderRadius: 20, marginRight: 10 }}
          />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 14, fontWeight: 'bold' }}>
              {item.first_name} {item.last_name}
            </Text>
          </View>
          <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
            <Text style={{ fontSize: 22 }}>{isFav ? '⭐' : '☆'}</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
        {rowItems.map(item => {
          const isFav = favorites.includes(item.id);
          return (
            <View
              key={item.id}
              style={{
                width: '48%',
                minHeight: 80,
                flexDirection: 'row',
                padding: 10,
                backgroundColor: '#fff',
                borderRadius: 8,
                alignItems: 'center',
              }}
            >
              <Image
                source={{ uri: item.avatar }}
                style={{ width: 40, height: 40, borderRadius: 20, marginRight: 10 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: 'bold' }}>
                  {item.first_name} {item.last_name}
                </Text>
              </View>
              <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
                <Text style={{ fontSize: 22 }}>{isFav ? '⭐' : '☆'}</Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    );
  };

  return (
    <ImageBackground
      source={
        users[0]?.avatar
          ? { uri: users[0].avatar }
          : { uri: 'https://via.placeholder.com/150' }
      }
      style={{ flex: 1 }} 
      blurRadius={12}
    >
      <View style={{ padding: 10 }}>
        <TextInput
          placeholder="Search user"
          placeholderTextColor="#000"
          value={search}
          onChangeText={setSearch}
          style={{
            backgroundColor: '#fff',
            padding: 10,
            borderRadius: 8,
            marginBottom: 10,
          }}
        />

        <FlatList
          data={rows}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderRow}
          

        onEndReached={() => {
  if (showOnlyFavorites) return;

  if (!onEndReachedCalledDuringMomentum.current) {
    loadUsers();
    onEndReachedCalledDuringMomentum.current = true;
  }
}}

          onEndReachedThreshold={0.3}
          ListFooterComponent={loading ? <ActivityIndicator size="large" /> : null}
          
  contentContainerStyle={{
    paddingBottom: 50,
  }}
        />
        {page <= totalPages && !loading && (
  <TouchableOpacity
    onPress={loadUsers}
    style={{
      backgroundColor: '#fff',
      padding: 12,
      borderRadius: 8,
      alignItems: 'center',
      marginTop: 10,
    }}
  >
    <Text style={{ fontSize: 16 }}>⬇ Load More</Text>
  </TouchableOpacity>
)}

      </View>
    </ImageBackground>
  );
};

export default UsersScreen;
