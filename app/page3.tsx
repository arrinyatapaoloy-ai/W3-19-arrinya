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

export default function Square() {
  const router = useRouter();

  const [mass, setMass] = useState("");
  const [velocity, setVelocity] = useState("");
  const [energy, setEnergy] = useState(0);

  function calKineticEnergy() {
    const m = parseFloat(mass) || 0;
    const v = parseFloat(velocity) || 0;

    const e = 0.5 * m * v * v;
    setEnergy(e);
  }

  return (
    <View style={styles.body}>

      <View style={styles.container}>

       <Text style={styles.mainTitle}>คำนวณพลังงานจลน์</Text>
        <Text style={styles.textResult}>
          มวล {mass || 0} kg{"\n"}
          ความเร็ว {velocity || 0} m/s{"\n"}
          พลังงานจลน์ {energy} J
        </Text>

        <TextInput
          value={mass}
          onChangeText={setMass}
          style={styles.textInput}
          placeholder="มวล (kg)"
          keyboardType="numeric"
        />
        <TextInput
          value={velocity}
          onChangeText={setVelocity}
          style={styles.textInput}
          placeholder="ความเร็ว (m/s)"
          keyboardType="numeric"
        />
        <TouchableOpacity style={styles.button} onPress={() => calKineticEnergy()}>
          <Text style={styles.textButton}>คำนวณ</Text>
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <TouchableOpacity
          style={styles.button2}
          onPress={() => router.navigate("..")}
        >
          <FontAwesome6 name="chevron-left" size={20} />
          <Text style={styles.textButton}>กลับหน้าแรก</Text>
        </TouchableOpacity>
      </View>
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
    width: "40%",
    justifyContent: "center",
  },
  textButton: {
    fontSize: 20,
    fontWeight: "700",
  },
  body: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
    gap: 20,
    width: "100%",
  },
});
