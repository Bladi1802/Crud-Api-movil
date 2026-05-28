import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

type Post = {
  id: number;
  title: string;
  body: string;
};

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      const data = await response.json();

      setPosts(data.slice(0, 10));
    } catch (error) {
      Alert.alert("Error", "No se pudieron cargar los datos");
    }
  };

  const savePost = () => {
    if (title.trim() === "" || body.trim() === "") {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    if (editingId !== null) {
      const updatedPosts = posts.map((post) =>
        post.id === editingId
          ? { ...post, title: title, body: body }
          : post
      );

      setPosts(updatedPosts);

      setEditingId(null);
    } else {
      const newPost: Post = {
        id: Date.now(),
        title,
        body,
      };

      setPosts([newPost, ...posts]);
    }

    setTitle("");
    setBody("");
  };

  const editPost = (post: Post) => {
    setTitle(post.title);
    setBody(post.body);
    setEditingId(post.id);
  };

  const deletePost = (id: number) => {
    const filteredPosts = posts.filter((post) => post.id !== id);

    setPosts(filteredPosts);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CRUD con API Pública</Text>

      <TextInput
        placeholder="Título"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Descripción"
        style={[styles.input, styles.textArea]}
        value={body}
        onChangeText={setBody}
        multiline
      />

      <Button
        title={editingId !== null ? "Actualizar" : "Crear"}
        onPress={savePost}
      />

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>

            <Text>{item.body}</Text>

            <View style={styles.buttonsContainer}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => editPost(item)}
              >
                <Text style={styles.buttonText}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deletePost(item.id)}
              >
                <Text style={styles.buttonText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f2f2",
  },

  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  textArea: {
    height: 80,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  buttonsContainer: {
    flexDirection: "row",
    marginTop: 10,
    gap: 10,
  },

  editButton: {
    backgroundColor: "#1976D2",
    padding: 10,
    borderRadius: 8,
  },

  deleteButton: {
    backgroundColor: "#D32F2F",
    padding: 10,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});