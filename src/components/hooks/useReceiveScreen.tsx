import { useState } from 'react';
import { Platform } from 'react-native';
import * as RNFS from '@dr.pogodin/react-native-fs';
export default function useReceiveScreen() {
  const [isLoading, setisLoading] = useState(false);
  const [receivedFiles, setreceivedFiles] = useState<formattedFile[]>();

  // function to get file from the directory
  async function getFileFromDirectory() {
    setisLoading(true);
    const PlatfromPath =
      Platform.OS === 'android'
        ? `${RNFS.DownloadDirectoryPath}/`
        : `${RNFS.DocumentDirectoryPath}/`;

    try {
      const exists = await RNFS.exists(PlatfromPath);

      if (!exists) {
        setreceivedFiles([]);
        setisLoading(false);
        return;
      }

      const allFiles = await RNFS.readDir(PlatfromPath);

      const formattedFiles = allFiles
        ?.filter(file => !file.name.startsWith('mmkv')) // ignore MMKV files
        ?.map(file => ({
          id: file.name,
          name: file.name,
          size: file.size,
          uri: file.path,
          mimeType: file.name.split('.').pop() || 'unknown',
        }));

      setreceivedFiles(formattedFiles);
    } catch (error) {
      setreceivedFiles([]);
      console.log('got error here--->>>', error);
    } finally {
      setisLoading(false);
    }
  }

  return { isLoading, receivedFiles, getFileFromDirectory };
}
