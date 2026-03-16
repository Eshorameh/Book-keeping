import { View, Text, StyleSheet} from 'react-native'
import React from 'react'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import COLORS, {colors} from "../constants/colors";
import { Background } from '@react-navigation/elements';

export default function SafeScreen({children}) {
    const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container,{paddingTop: insets.top}]}>
        {children}
    </View>
  )
};

const styles = StyleSheet.create({

    container: {
        flex: 1,
        Background: COLORS.background
    }
});