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

  const [width, setWidth] = useState("");
  const [lenght, setLenght] = useState("");
  const [area, setArea] = useState(0);

  function calSquare() {
    const widthNum = Number(width);
    const lenghtNum = Number(lenght);

    let result = widthNum * lenghtNum;
    setArea(result);
  }

  return (
    <View style={styles.body}>
      <View style={styles.container}>
        <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>

        <Text style={styles.textResult}>
          กว้าง {width} ซม. ยาว {lenght} ซม. พื้นที่คือ {area} ตร.ซม.
        </Text>

        <TextInput
          value={width.toString()}
          onChangeText={setWidth}
          style={styles.textInput}
          placeholder="ความกว้าง"
        />
        <TextInput
          value={lenght.toString()}
          onChangeText={setLenght}
          style={styles.textInput}
          placeholder="ความยาว"
        />
        <TouchableOpacity style={styles.button} onPress={() => calSquare()}>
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

        <TouchableOpacity
          style={styles.button2}
          onPress={() => router.navigate("/page3")}
        >
          <Text style={styles.textButton}>ไปหน้า 3</Text>
          <FontAwesome6 name="angle-right" size={20} />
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
