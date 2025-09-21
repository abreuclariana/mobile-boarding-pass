import { ImageBackground, View, Text } from "react-native";
import { Flight } from "@/components/flight";
import { Info } from "@/components/info";
import { Ionicons } from "@expo/vector-icons";
 import {styles} from "./styles";
 import { colors } from "../../styles/colors";

export default function Home() {
    return (
    <View style={styles.container}>
        <ImageBackground style={styles.header} source={require("../../assets/cover.jpg")}>
            {/* Header content goes here */}
            <Text style={styles.tittle}>Boarding Pass</Text>
            <Text style={styles.subtitle}>There are 45 days left until your trip</Text>
        </ImageBackground>
        <View style={styles.ticket}>
        <View style={styles.content}>
        <View style={styles.flight}>
     
     <Flight label="Salvador" value="GRU" />

         <View style={styles.duration}>
          <Ionicons name="airplane-sharp" size={32} color={colors.black}/>
          <Text style={styles.hours}>
            13h45 min</Text>
        
        </View>
        <Flight label="New York" value="JFK" />
    
      </View>
      <Text style={styles.label}>Passengers</Text>
      <Text style={styles.name}>Clariana Abreu</Text>
      <View style={styles.details}>
        <View style={styles.inline}>
        <Info label="Date" value="December 17th"/>
        <Info label="Boarding" value="10:00 AM"/>
        </View>
      </View>
    </View>
  </View>
</View>);
    
}