/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { hideSplash } from 'react-native-splash-view';
import { StatusBar, useColorScheme } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useEffect } from 'react';
import Router from "./src/router"
import { createTable, getDBConnection, getItems, } from './src/db/sqlite';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  useEffect(()=>{
    const setupDB = async () => {
      const db = await getDBConnection();
      await createTable(db);
      // await insertItem(db, 'Hello SQLite 👋');
      const allItems = await getItems(db);
      console.log('📜 Items:', allItems);
    };

    setupDB();
    let splashTimer = setTimeout(()=>{
      // checkForUser();
      hideSplash();
    }, 500)

    return ()=>{
      clearTimeout(splashTimer)
    }
  }, [])

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  return (
    <Router />
  );
}

export default App;
