import {View , Text,StyleSheet , ScrollView ,Alert ,TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({navigation}) {
   
    return(
      <View style={styles.screen}>
       <ScrollView style={styles.container}>
        <View style={styles.headerRow}>
            <Text style={styles.greeting}>Hiii! Gayan</Text>
            <Ionicons name="notifications" size={28} color="#FBBF24" />
        </View>    

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.actionCard}
                onPress={() =>
                  Alert.alert(
                    'Live Capacity',
                    'Auditorium: 95% Full\nConference Hall: 65% Moderate\nLab 02: 25% Low'
                  )
                }
              >
                <Ionicons name="people" size={40} color="#6366F1" />
                <Text style={styles.actionLabel}>Crowd</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionCard}
                onPress={() =>
                  Alert.alert('Campus Map', 'Showing nearby halls and exits.')
                }
              >
                <Ionicons name="earth" size={40} color="#111827" />
                <Text style={styles.actionLabel}>Map</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionCard}
                onPress={() =>
                  Alert.alert('SOS Alert', 'Nearest safe exit: Gate C. Stay calm!')
                }
              >
                <Ionicons name="alert-circle" size={40} color="#F43F5E" />
                <Text style={styles.actionLabel}>SOS</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.buttonBox}>
      </View>

        

        <Text style={styles.sectionTitle}>Upcoming</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>AI & Future Tech</Text>
          <Text>Auditorium • 10.00 a.m</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Cyber Security Workshop</Text>
          <Text>Conference hall • 1.00 p.m</Text>
        </View>

       <TouchableOpacity style={styles.Logoutbutton} onPress={() => navigation.navigate('Login')}>
           <Text style={styles.buttonText}>Log out</Text>
        </TouchableOpacity>

       </ScrollView>
      <View style={styles.bottomBar}>
        <Ionicons name="home" size={26} color="#3B82F6" />
        <Ionicons name="location-outline" size={26} color="#111827" />
        <Ionicons name="qr-code-outline" size={26} color="#111827" />
        <Ionicons name="notifications-outline" size={26} color="#F59E0B" />
        <Ionicons name="person-circle-outline" size={28} color="#111827" />
    </View> 
    </View>
     
    );
    
}

//styles
const styles = StyleSheet.create({
  //screen and layouts
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8FAFF',
  },
  //top header greitng and bell icon
    headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4B5563',
    marginBottom: 16,
  },
  //upcoming event sections
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F766E',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#E2E8F0',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 4,
  },
  // cards -crowd,map,sos
  actionRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 20,
},
actionCard: {
  width: '31%',
  backgroundColor: '#E0E7FF',
  borderWidth: 1,
  borderColor: '#9CA3AF',
  borderRadius: 14,
  paddingVertical: 18,
  alignItems: 'center',
},
actionLabel: {
  marginTop: 8,
  fontSize: 15,
  fontWeight: '600',
  color: '#1E3A8A',
},
//nav bar styles
screen: {
  flex: 1,
  backgroundColor: '#F8FAFF',
},
bottomBar: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  backgroundColor: '#BAE6FD',
  paddingTop: 12,
  paddingBottom: 50, 
  borderTopWidth: 1,
  borderTopColor: '#93C5FD',
},
//log out button
  Logoutbutton: {
    backgroundColor: '#6E72F5', 
    borderRadius: 10,
    width: 300,
    paddingVertical: 12,
    alignSelf: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
   buttonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
});