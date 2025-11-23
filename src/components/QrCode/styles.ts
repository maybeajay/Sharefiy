import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  sheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },

  closeBtn: {
    position: "absolute",
    right: 15,
    top: 15,
  },

  header: {
    fontSize: 28,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },

  qrBox: {
    width: 200,
    height: 200,
    alignSelf: "center",
    marginBottom: 20,
  },

  qrImage: {
    width: "100%",
    height: "100%",
  },

  info: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 8,
  },

  bottomText: {
    textAlign: "center",
    fontSize: 16,
    color: "#777",
    marginTop: 10,
  },
});

export default styles