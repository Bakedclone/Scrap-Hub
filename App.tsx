import React, { useEffect, useState, Suspense } from "react";
import { ActivityIndicator, Platform, Text, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import * as FileSystem from "expo-file-system";
import { Asset } from "expo-asset";
import TabNavigator from "./src/navigators/TabNavigator";
import { SQLiteProvider } from "expo-sqlite/next";

const Stack = createNativeStackNavigator();
const loadDatabase = async () => {
  const dbName = "data.db";
  const dbAsset = require("./assets/database/data.db");
  const dbUri = Asset.fromModule(dbAsset).uri;
  const dbFilePath = `${FileSystem.documentDirectory}SQLite/${dbName}`;

  const fileInfo = await FileSystem.getInfoAsync(dbFilePath);
  if (!fileInfo.exists) {
    await FileSystem.makeDirectoryAsync(
      `${FileSystem.documentDirectory}SQLite`,
      { intermediates: true }
    );
    await FileSystem.downloadAsync(dbUri, dbFilePath);
  }
};

const App = () => {
  const [dbLoaded, setDbLoaded] = useState(false);
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    const prepare = async () => {
      try {
        // Keep splash screen visible
        await SplashScreen.preventAutoHideAsync();

        // Load database
        await loadDatabase();
        setDbLoaded(true);

        // Load fonts
        await useFonts({
          ReadexPro: require("./assets/fonts/ReadexPro.ttf"),
        });
      } catch (e) {
        console.warn(e);
      } finally {
        setAppReady(true);
      }
    };

    prepare();
  }, []);

  const onLayoutRootView = async () => {
    if (appReady) {
      await SplashScreen.hideAsync();
    }
  };

  if (!appReady) {
    return null; // Use SplashScreen here
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Suspense
          fallback={
            <View style={{ flex: 1 }}>
            <ActivityIndicator size={"large"} />
            <Text>Loading Database...</Text>
          </View>
          }
        >
          <SQLiteProvider databaseName="data.db" useSuspense>
            <SafeAreaView style={{ flex: 1 }} onLayout={onLayoutRootView}>
              <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Tab" component={TabNavigator} />
              </Stack.Navigator>
            </SafeAreaView>
          </SQLiteProvider>
        </Suspense>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
