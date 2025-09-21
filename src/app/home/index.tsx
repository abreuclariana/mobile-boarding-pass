import { ImageBackground, View, Text } from "react-native";
import { Flight } from "@/components/flight";
import { Info } from "@/components/info";
import { Ionicons } from "@expo/vector-icons";
 import {styles} from "./styles";
 import { colors } from "../../styles/colors";
 import QRCode from "react-native-qrcode-svg";
 import Svg, { Line, Circle } from 'react-native-svg';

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
      <Text style={styles.label}>Passenger</Text>
      <Text style={styles.name}>Clariana Abreu</Text>
      <View style={styles.details}>
        <View style={styles.inline}>
        <Info label="Date" value="December 17th"/>
        <Info label="Boarding" value="10:00 AM"/>
        </View>
      </View>
    </View>

    <View> 
      <Svg height={20} width="100%">
        <Line x1="0" y1="50%" x2="100%" y2="50%" stroke={colors.gray[400]} strokeWidth={1} strokeDasharray="5,5"
         />
         <Circle cx="0" cy="50%" r="8" fill={colors.black}  strokeWidth={2} />
         <Circle cx="100%" cy="50%" r="8" fill={colors.black} strokeWidth={2} />
      </Svg>
    </View>
    
    <View style={styles.footer}>

      <View style={styles.footerContent}>
        <View style={styles.inline}>
          <Info label="Flight" value="YZ 607"/>
          <Info label="Seat" value="29G"/>
        </View>

        <View style={styles.inline}>
          <Info label="Terminal" value="3"/>
          <Info label="Gate" value="39"/>
        </View>
       </View>

      <QRCode value="boarding code" size={130}/>
    </View>
  </View>
</View>);
    
}