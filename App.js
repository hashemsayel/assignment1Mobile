import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, TextInput, View, TouchableOpacity, Text, Keyboard } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const [url, setUrl] = useState('https://example.com');
  const [input, setInput] = useState('');

  const handleGo = () => {
    Keyboard.dismiss();
    setUrl(input.startsWith('http') ? input : `https://${input}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBar}>
        <TextInput
          style={styles.input}
          placeholder="Enter website URL"
          value={input}
          onChangeText={setInput}
          autoCapitalize="none"
          keyboardType="url"
        />
        <TouchableOpacity style={styles.goButton} onPress={handleGo}>
          <Text style={{ color: 'white' }}>Go</Text>
        </TouchableOpacity>
      </View>
      <WebView 
        source={{ uri: url }} 
        style={styles.webview} 
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchBar: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#eee',
    zIndex: 1
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginRight: 10
  },
  goButton: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5
  },
  webview: { flex: 1, zIndex: 0 },
});