import { useCallback, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-simple-toast";
import { Storage } from "../../../db/mmkv";

type UseUserNameReturn = {
  name: string | undefined;
  handleTextChange: (val: string) => void;
  handlePress: () => void;
};

export const useUserName = (): UseUserNameReturn => {
  const [name, setName] = useState<string | undefined>(undefined);
  const navigation = useNavigation();

  let mmkvStorage = Storage;
  const handleTextChange = useCallback((val: string) => {
    setName(val);
  }, []);

  const handlePress = useCallback(() => {
    if (!name?.trim() || name.trim() === "") {
      Toast.show("Name is required", Toast.SHORT);
      return;
    }
    else{
      mmkvStorage.setItem("name", name);
      navigation.reset({
      index: 1,
      routes: [{ name: "Home" as never }],
    });
    }
  }, [name, navigation]);

  return { name, handleTextChange, handlePress };
};
