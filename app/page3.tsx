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

  // พท.สี่เหลี่ยม = กว้าง * ยาว

  const [price, setPrice] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [interest, setInterest] = useState(0);
  const [total, setTotal] = useState(0);

  function calIntersest() {
    const p = parseFloat(price) || 0;
    const r = parseFloat(rate) || 0;
    const t = Number(time);

    const i = p * r * t;
    setInterest(i);
    setTotal(p + i);
  }

  return (
    <View style={styles.body}>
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

      <View style={styles.container}>

        <Text style={styles.mainTitle}>คำนวณดอกเบี้ย</Text>
        <Text style={styles.textResult}>
          เงินต้น {price || 0} บาท{"\n"}
          ดอกเบี้ย {interest} บาท{"\n"}
          ยอดรวม {total} บาท
        </Text>

        <TextInput
          value={price}
          onChangeText={setPrice}
          style={styles.textInput}
          placeholder="เงินต้น (บาท)"
        />
        <TextInput
          value={rate}
          onChangeText={setRate}
          style={styles.textInput}
          placeholder="อัตราดอกเบี้ย"
        />
        <TextInput
          value={time}
          onChangeText={setTime}
          style={styles.textInput}
          placeholder="ระยะเวลา (ปี)"
        />
        <TouchableOpacity style={styles.button} onPress={() => calIntersest()}>
          <Text style={styles.textButton}>คำนวณ</Text>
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
    backgroundColor: "#cafcd7",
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
    backgroundColor: "#fcd9d7",
    borderRadius: 15,
    margin: 10,
  },
  button2: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#fcd9d7",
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
