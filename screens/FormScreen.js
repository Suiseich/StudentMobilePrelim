import React, { useState } from "react";
import { StyleSheet, View, Button, TextInput, Text } from "react-native";

export default function FormScreen({ navigation }) {
  const [studentId, setStudentId] = useState("");
  const [fullName, setFullName] = useState("");
  const [course, setCourse] = useState("");
  const [yearLevel, setYearLevel] = useState("");
  const [dateRegistered, setDateRegistered] = useState("");

  const handleSubmit = () => {
    const studentData = {
      studentId: studentId,
      fullName: fullName,
      course: course,
      yearLevel: yearLevel,
      dateRegistered: dateRegistered,
    };

    navigation.navigate("Confirmation", { data: studentData });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Registration</Text>

      <TextInput
        style={styles.input}
        placeholder="Student ID"
        value={studentId}
        onChangeText={setStudentId}
      />
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
      />
      <TextInput
        style={styles.input}
        placeholder="Course"
        value={course}
        onChangeText={setCourse}
      />
      <TextInput
        style={styles.input}
        placeholder="Year Level"
        value={yearLevel}
        onChangeText={setYearLevel}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Date Registered (YYYY-MM-DD)"
        value={dateRegistered}
        onChangeText={setDateRegistered}
      />

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f0f8ff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },
  input: {
    width: "90%",
    height: 50,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: "#fff",
  },
});
