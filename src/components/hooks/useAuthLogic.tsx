import { useNavigation } from '@react-navigation/native';
import { Storage } from '../../db/mmkv';

export default function useAuthLogic() {
  const mmkvStorage = Storage;
  const navigation = useNavigation();

  function checkForUser() {
    let userExist = mmkvStorage.getItem('name');
    console.log("userExist", userExist)
    if (userExist) {
      navigation.reset({
        index: 1,
        routes: [{ name: 'Home' as never }],
      });
    }else{
      navigation.navigate("OnBoarding" as never);
    }
  }

  return {checkForUser}
}
