import React from "react";
import { StyleSheet, Text, View, Button } from "react-native";

export default function ConfirmationScreen({ route, navigation }) {
  const { data } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Confirm Your Details</Text>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>{data.studentId}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Full Name:</Text>
        <Text style={styles.value}>{data.fullName}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Course:</Text>
        <Text style={styles.value}>{data.course}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Year Level:</Text>
        <Text style={styles.value}>{data.yearLevel}</Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Date Registered:</Text>
        <Text style={styles.value}>{data.dateRegistered}</Text>
      </View>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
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
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 40,
  },
  infoRow: {
    flexDirection: "row",
    width: "90%",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#dcdcdc",
  },
  label: {
    fontSize: 18,
    fontWeight: "500",
    color: "#555",
  },
  value: {
    fontSize: 18,
    color: "#000",
    marginLeft: 10,
  },
});
