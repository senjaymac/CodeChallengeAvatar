import React, { useState, useEffect } from 'react';
import { Text, Image, TouchableOpacity, FlatList, Alert, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';

const App = () => {
  const [title, setTitle] = useState('Welcome');
  const [currentImage, setCurrentImage] = useState(0);
  const [posts, setPosts] = useState<any[]>([]);

  const avatarImages = [
    'https://randomuser.me/api/portraits/men/1.jpg',
    'https://randomuser.me/api/portraits/women/2.jpg',
  ];

  const changeTitle = () => {
    setTitle('Hello Senja!');
  };

  const changeImage = () => {
    setCurrentImage(prev => (prev + 1) % avatarImages.length);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts/');
      setPosts(response.data.slice(0, 10)); // Only first 10 posts
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch posts');
    }
  };

  const showPostDetails = (userId: number, id: number) => {
    Alert.alert('Post Details', `User ID: ${userId}\nPost ID: ${id}`);
  };

  const renderPost = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.postItem}
      onPress={() => showPostDetails(item.userId, item.id)}
    >
      <Text style={styles.postTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <Text style={styles.title}>{title}</Text>
      
      <TouchableOpacity onPress={changeImage}>
        <Image
          source={{ uri: avatarImages[currentImage] }}
          style={styles.avatar}
        />
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button} onPress={changeTitle}>
        <Text style={styles.buttonText}>Change Title</Text>
      </TouchableOpacity>
      
      <Text style={styles.listTitle}>Posts</Text>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={item => item.id.toString()}
        style={styles.list}
      />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#3498db',
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#2c3e50',
  },
  list: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
  },
  postItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  postTitle: {
    fontSize: 14,
    color: '#2c3e50',
  },
});

export default App;