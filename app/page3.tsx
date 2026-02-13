import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";

export default function ConvertCmToInch() {
  const router = useRouter();

  const [cm, setCm] = useState("");
  const [inch, setInch] = useState(0);

  function convert() {
    const value = parseFloat(cm) || 0;
    const result = value / 2.54;
    setInch(result.toFixed(2));
  }

  return (
    <View style={styles.body}>
      <View style={styles.container}>
        <Text style={styles.mainTitle}>แปลงเซนติเมตรเป็นนิ้ว</Text>

        <Text style={styles.textResult}>
          {cm || 0} cm = {inch} in
        </Text>

        <TextInput
          value={cm}
          onChangeText={setCm}
          style={styles.textInput}
          placeholder="กรอกค่าเซนติเมตร (cm)"
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.button} onPress={convert}>
          <Text style={styles.textButton}>แปลงหน่วย</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.button2}
        onPress={() => router.navigate("..")}
      >
        <FontAwesome6 name="chevron-left" size={20} />
        <Text style={styles.textButton}>กลับหน้าแรก</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    width: "100%",
  },
  mainTitle: {
    fontSize: 30,
    fontWeight: "700",
  },
  textInput: {
    backgroundColor: "#cae6fcff",
    padding: 15,
    borderWidth: 1,
    width: "80%",
    borderRadius: 10,
  },
  textResult: {
    fontSize: 23,
    fontWeight: "500",
  },
  button: {
    padding: 15,
    backgroundColor: "#f3d7fcff",
    borderRadius: 15,
    margin: 10,
  },
  button2: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#adffa7ff",
    borderRadius: 15,
    margin: 10,
    alignItems: "center",
    gap: 10,
    width: "60%",
    justifyContent: "center",
  },
  textButton: {
    fontSize: 20,
    fontWeight: "700",
  },
  body: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    width: "100%",
  },
});
