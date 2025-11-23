import { Image } from "react-native";
import { onBoardingTypes } from "../../types/onBoardingTypes";

const data: onBoardingTypes[] = [
  {
    id: 1,
    image: Image.resolveAssetSource(require("../../assets/images/Image1.png")).uri,
    description: "Share Files, Music with ease",
    textColor: "#f8dac2",
    backgroundColor: "#154f40",
  },
  {
    id: 2,
    image: Image.resolveAssetSource(require("../../assets/images/Image2.png")).uri,
    description: "Share Bw IOS & Android",
    textColor: "#154f40",
    backgroundColor: "#fd94b2",
  },
  {
    id: 3,
    image: Image.resolveAssetSource(require("../../assets/images/Image3.png")).uri,
    description: "No need of network as it works offline!",
    textColor: "black",
    backgroundColor: "#f8dac2",
  },
];

export default data;
