// file: app/index.tsx

import EquipmentCard from '@/components/EquipmentCard';
import { Equipment, useCart } from '@/context/CartContext';
import { FontAwesome } from '@expo/vector-icons';
import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// GANTI DENGAN IP ADDRESS LAPTOP YANG LU PAKE!
const API_BASE_URL = 'http://192.168.100.6:8000'; 

// Definisikan tipe data agar sesuai dengan API
type Category = {
  id: number;
  name: string;
};

// --- TAMBAHAN BARU: Mendefinisikan 'cetakan' atau tipe untuk props ListHeader ---
type ListHeaderProps = {
  searchQuery: string;
  setSearchQuery: (text: string) => void;
  categories: Category[];
  selectedCategory: number | null;
  setSelectedCategory: (id: number | null) => void;
  cartItemCount: number;
  onCartPress: () => void;
};

// Menambahkan tipe : React.FC<ListHeaderProps> ke komponen ListHeader
const ListHeader: React.FC<ListHeaderProps> = ({ searchQuery, setSearchQuery, categories, selectedCategory, setSelectedCategory, cartItemCount, onCartPress }) => (
  <>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Equipment</Text>
      <TouchableOpacity style={styles.cartContainer} onPress={onCartPress}>
        <FontAwesome name="shopping-basket" size={24} color="white" />
        {cartItemCount > 0 && (
          <View style={styles.badge}><Text style={styles.badgeText}>{cartItemCount}</Text></View>
        )}
      </TouchableOpacity>
    </View>
    <View style={styles.searchContainer}>
      <FontAwesome name="search" size={20} color="#888" style={styles.searchIcon} />
      <TextInput
        placeholder="Search equipment..."
        style={styles.searchInput}
        placeholderTextColor="#888"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
    </View>
    <View>
        <Text style={styles.categoryTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScrollView}>
            <TouchableOpacity style={[styles.categoryButton, selectedCategory === null ? styles.categoryButtonActive : {}]} onPress={() => setSelectedCategory(null)}>
                <Text style={[styles.categoryText, selectedCategory === null ? styles.categoryTextActive : {}]}>All</Text>
            </TouchableOpacity>
            {categories.map((cat) => (
                <TouchableOpacity key={cat.id} style={[styles.categoryButton, selectedCategory === cat.id ? styles.categoryButtonActive : {}]} onPress={() => setSelectedCategory(cat.id)}>
                    <Text style={[styles.categoryText, selectedCategory === cat.id ? styles.categoryTextActive : {}]}>{cat.name}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    </View>
  </>
);

export default function HomeScreen() {
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  
  const { totalItems } = useCart();
  const router = useRouter();

  const fetchEquipments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory) params.append('category_id', selectedCategory.toString());
      const response = await axios.get(`${API_BASE_URL}/equipments?${params.toString()}`);
      setEquipments(response.data);
    } catch (err) {
      setError('Gagal mengambil data alat.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    const fetchCategories = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/categories`);
            setCategories(response.data);
        } catch (err) {
            console.error("Gagal mengambil kategori:", err);
        }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => { fetchEquipments(); }, 500);
    return () => { clearTimeout(handler); };
  }, [fetchEquipments]);

  const renderContent = () => {
    if (loading) { return (<View style={styles.center}><ActivityIndicator size="large" color="#6A5AE0" /></View>); }
    if (error) { return (<View style={styles.center}><Text style={styles.errorText}>{error}</Text></View>); }
    if (equipments.length === 0) { return (<View style={styles.center}><Text>No equipment found.</Text></View>); }
    return (
      <FlatList data={equipments} renderItem={({ item }) => <EquipmentCard item={item} />} keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false} numColumns={2} contentContainerStyle={{ paddingBottom: 100 }} />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ListHeader 
        searchQuery={searchQuery} setSearchQuery={setSearchQuery} categories={categories}
        selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
        cartItemCount={totalItems} onCartPress={() => router.push('/cart')}
      />
      {renderContent()}
    </SafeAreaView>
  );
}

// Bagian styles tetap sama
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F4F6F8' },
    header: { backgroundColor: '#6A5AE0', paddingTop: 40, paddingBottom: 20, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: 'white' },
    cartContainer: { position: 'relative', padding: 5 },
    badge: { position: 'absolute', top: 0, right: 0, backgroundColor: '#E91E63', borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
    badgeText: { color: 'white', fontSize: 12, fontWeight: 'bold' },
    searchContainer: { backgroundColor: 'white', borderRadius: 12, paddingHorizontal: 15, marginHorizontal: 20, marginTop: -15, flexDirection: 'row', alignItems: 'center', elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, marginBottom: 10 },
    searchIcon: { marginRight: 10 },
    searchInput: { flex: 1, height: 50, fontSize: 16, color: '#333' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    errorText: { color: 'red' },
    categoryTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginHorizontal: 20, marginTop: 10 },
    categoryScrollView: { paddingHorizontal: 20, paddingVertical: 10 },
    categoryButton: { paddingVertical: 8, paddingHorizontal: 16, backgroundColor: 'white', borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#ddd' },
    categoryButtonActive: { backgroundColor: '#6A5AE0', borderColor: '#6A5AE0' },
    categoryText: { color: '#6A5AE0', fontWeight: 'bold', fontSize:14 },
    categoryTextActive: { color: 'white' },
});