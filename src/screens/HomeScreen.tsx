import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { MetalRates } from "../../types";
import { useSQLiteContext } from "expo-sqlite/next";
import MetalRateList from "../components/MetalRateList";

const HomeScreen = () => {
  const [metalRates, setMetalRates] = React.useState<MetalRates[]>([]);

  const db = useSQLiteContext();

  useEffect(() => {
    db.withTransactionAsync(async () => {
      await getData();
    });
  }, [db]);

  async function getData() {
    const result = await db.getAllAsync<MetalRates>(
      `SELECT * FROM MetalRates;`
    );
    setMetalRates(result);
    console.log(result);
  }
  return (
      <View>
        <Text style={styles.fonttest}>Home Screen</Text>
        <MetalRateList MetalRates={metalRates}/>
      </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  fonttest: {
    // fontFamily: "ReadexPro",
    color: "red",
  },
});
