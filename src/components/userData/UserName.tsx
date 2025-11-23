import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import { primary, slate } from '../../constants/color';
import { useUserName } from './hooks/useUserName';
const UserName = () => {
  const {handlePress, handleTextChange, name, } = useUserName();
  return (
    <View style={styles.container}>
      <View style={styles.inputSection}>
        <Text style={styles.headerText}>What should we call you?</Text>
        <TextInput
          value={name}
          onChangeText={(text)=>handleTextChange(text)}
          placeholder="Name..."
          style={styles.nameInput}
          placeholderTextColor={slate}
        />
      </View>
      <TouchableOpacity style={styles.nextButton} onPress={handlePress} activeOpacity={0.7}>
        <Text style={styles.nextButtonText}>Let's go</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 40,
  },
  nextButton: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  inputSection: {
    alignItems: 'center',
    width: '80%',
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 38,

  },
  nameInput: {
    width: '100%',
    borderRadius: 20,
    height: 50,
    borderWidth: 2,
    paddingHorizontal: 12,
    borderColor: slate,
  },
});

export default UserName;
