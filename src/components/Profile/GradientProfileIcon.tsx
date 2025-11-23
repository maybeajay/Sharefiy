import React, { memo, useState } from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { generateGradientColors, getInitials } from '../../utils/helper';
import QrCodeModal from '../QrCode/QrCodeModal';

type Props = {
  name: string;
  size: number;
  textSize: number;
};

const GradientProfileIcon = ({ name, size = 60, textSize = 22 }: Props) => {
  // Get name either from props or from storage

  const initials = getInitials(name);
  const [c1, c2] = generateGradientColors();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
    <TouchableOpacity style={[styles.container, { width: size, height: size }]} activeOpacity={0.6} onPress={()=>setShowModal(true)}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={c1} />
            <Stop offset="1" stopColor={c2} />
          </LinearGradient>
        </Defs>

        <Rect width={size} height={size} rx={size / 2} fill="url(#grad)" />
      </Svg>

      <Text
        style={[
          styles.initials,
          { fontSize: textSize },
        ]}
      >
        {initials}
      </Text>
    </TouchableOpacity>
    <QrCodeModal visible={showModal} onClose={() => setShowModal(false)} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 999,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    position: 'absolute',
    fontWeight: '700',
    color: '#fff',
  },
});

export default memo(GradientProfileIcon);
