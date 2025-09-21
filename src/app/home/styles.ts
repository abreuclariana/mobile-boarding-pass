import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";
import { fonFamily } from "../../styles/fontFamily";


export const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.black,
      alignItems: 'center',
      
    },
    header: {
      width: '100%',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },

    tittle: {
      fontSize: 24,
      fontFamily: fonFamily.bold,
      color: colors.white,
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 14,
      fontFamily: fonFamily.medium,
      color: colors.gray[300],
    },

    ticket: {
      backgroundColor: colors.white,
      width: '100%',
      borderRadius: 22,
      overflow: 'hidden',
      paddingBottom: 24, 
    },

    content: {
       padding: 20,
    },

    flight: {
       width: '100%',
       flexDirection: 'row',
       justifyContent: 'space-between',
       marginBottom: 52,
       alignItems: 'center',
    },

    duration: {
      alignItems: 'center',
       
    },

    hours: {
      color: colors.gray[800],
       fontSize: 14,
       fontFamily: fonFamily.regular, 
    },

    label: {
      color: colors.gray[400],
      fontSize: 12,
      textTransform: 'uppercase',
      fontFamily: fonFamily.regular,
    },

    name: { 
      color: colors.black,
      fontSize: 24,
      fontFamily: fonFamily.bold,
    },        

    details: {
      marginTop: 52,
    },  

    inline: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      
    },

    footer: {
      width: '100%',
      padding: 20,
      flexDirection: 'row',
      gap: 22,
    },

    footerContent: {
      flex: 1,
      gap:24,
    },
  });
  export default styles;