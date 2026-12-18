import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nhóm 4</Text>
      <Text style={styles.sub}> This project belong DHCNTT24E-IT!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#8a67eb' },
  title: { fontSize: 32, fontWeight: '700', color:'#e9f4f5' },
  sub: { marginTop: 8, color: '#e9f4f5' },
});
