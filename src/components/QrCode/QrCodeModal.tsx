import { Modal, View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";

import React from "react";
import styles from "./styles"
type QrProps = {
    visible: boolean,
    onClose: ()=>void;
}

const QrCodeModal = ({ visible, onClose }: QrProps) => {
  return (
    <Modal
      visible={visible}
      animationType="slide" 
      transparent
    >
      {/* Dimmed background */}
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={0.5}
        onPress={onClose}
      />

      {/* Sheet */}
      <View style={styles.sheet}>
        {/* X button */}
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Text style={{ fontSize: 26 }}>✕</Text>
        </TouchableOpacity>

        <Text style={styles.header}>Receive Files</Text>

        <View style={styles.qrBox}>
          <Image
            source={{ uri: "https://pngimg.com/d/qr_code_PNG1.png" }}
            resizeMode="contain"
            style={styles.qrImage}
          />
        </View>

        <Text style={styles.info}>Ensure you are on the same Wifi network</Text>

        <Text style={styles.bottomText}>{`Ask the sender to scan this QR code \n to transfer files`}</Text>
      </View>
    </Modal>
  );
};

export default QrCodeModal; 