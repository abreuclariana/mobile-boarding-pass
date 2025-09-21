import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";
import { fonFamily } from "../../styles/fontFamily";

export const styles = StyleSheet.create({
    label: {
      color: colors.gray[400],
      fontSize: 12,
      textTransform: 'uppercase',
      fontFamily: fonFamily.regular,
    },

    value: {
      color: colors.black,
      fontSize: 42,
      fontFamily: fonFamily.bold,
      marginTop: -10,
    },
  });