import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
export default function App() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>โปรแกรมคำนวณ</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.navigate("/square")}
      >
        <Text style={styles.textButton}>ไปหน้า 2 คำนวณพื้นที่สี่เหลี่ยม</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.navigate("/page3")}
      >
        <Text style={styles.textButton}>ไปหน้า 3 คำนวณเซนติเมตรเป็นนิ้ว</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20
  },
  mainTitle: {
    fontSize: 30,
    fontWeight: "700",
  },
  button: {
    padding: 15,
    backgroundColor: "#adffa7ff",
    borderRadius: 15,
    width: "80%",
  },
  textButton: {
    fontSize: 20,
    fontWeight: "700",
  },
});
