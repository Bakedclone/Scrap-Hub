import { Text, TouchableOpacity, View } from "react-native";

function MetalRateList({ MetalRates }) {
  return (
    <View style={{ gap: 15 }}>
      <Text>Hi</Text>
      {MetalRates.map((rates) => {
        <Text>{rates.id}</Text>;
      })}
    </View>
  );
}

export default MetalRateList;
