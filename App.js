import React, { useState } from "react";
import { StyleSheet, View, Text, TextInput, Button, SafeAreaView } from "react-native";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const [number1, setNumber1] = useState("");
  const [number2, setNumber2] = useState("");
  const [result, setResult] = useState("");

  const n1 = isNaN(parseFloat(number1)) ? 0 : parseFloat(number1);
  const n2 = isNaN(parseFloat(number2)) ? 0 : parseFloat(number2);

  const calcAdd = () => setResult((n1 + n2).toString());
  const calcSub = () => setResult((n1 - n2).toString());
  const calcMul = () => setResult((n1 * n2).toString());
  const calcDiv = () => setResult(n2 === 0 ? "∞" : (n1 / n2).toString());
  const clearAll = () => {
    setNumber1("");
    setNumber2("");
    setResult("");
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Calculator</Text>

      {/* Number 1 */}
      <View style={styles.row}>
        <Text style={styles.label}>Number 1</Text>
        <TextInput
          placeholder="0"
          keyboardType="numeric"
          value={number1}
          onChangeText={setNumber1}
          style={styles.input}
        />
      </View>

      {/* Number 2 */}
      <View style={styles.row}>
        <Text style={styles.label}>Number 2</Text>
        <TextInput
          placeholder="0"
          keyboardType="numeric"
          value={number2}
          onChangeText={setNumber2}
          style={styles.input}
        />
      </View>

      {/* Buttons */}
      <View style={styles.buttons}>
        <Button title=" + " onPress={calcAdd} />
        <Button title=" - " onPress={calcSub} />
        <Button title=" × " onPress={calcMul} />
        <Button title=" ÷ " onPress={calcDiv} />
      </View>

      {/* Result (read-only TextInput to match the exercise) */}
      <View style={styles.resultBox}>
        <Text style={styles.resultLabel}>Result</Text>
        <TextInput
          placeholder="0"
          value={result}
          editable={false}
          style={[styles.input, styles.resultInput]}
        />
      </View>

      <View style={{ marginTop: 8 }}>
        <Button title="Clear" onPress={clearAll} />
      </View>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 8,
  },
  row: {
    width: "100%",
    maxWidth: 320,
  },
  label: {
    marginBottom: 4,
    fontSize: 14,
    color: "#444",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    textAlign: "right",
    fontSize: 18,
    backgroundColor: "#fafafa",
  },
  buttons: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
    maxWidth: 320,
    justifyContent: "space-between",
    marginTop: 4,
  },
  resultBox: {
    width: "100%",
    maxWidth: 320,
    marginTop: 10,
  },
  resultLabel: {
    marginBottom: 4,
    fontSize: 14,
    color: "#444",
  },
  resultInput: {
    backgroundColor: "#f0f0f0",
  },
});