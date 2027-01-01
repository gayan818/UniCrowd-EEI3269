import {View , Text ,TextInput , TouchableOpacity ,StyleSheet} from "react-native";

export default function SignupScreen({navigation}) {
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.text}>Name</Text>
            <TextInput style={styles.input} placeholder="Your Name" />
            <Text style={styles.text}>Email / SID</Text>
            <TextInput style={styles.input} placeholder="Email / SID" />
            <Text style={styles.text}>Password</Text>
            <TextInput style={styles.input} placeholder="Password" secureTextEntry />
            <Text style={styles.text}>Retype Password</Text>
            <TextInput style={styles.input} placeholder="Password" secureTextEntry />
            <View style={styles.TermRow}>
              <Text style={styles.Text}>☐ I agree to the <Text style={styles.TermText}>Terms of use</Text> and privacy policy</Text>
            </View>
            <TouchableOpacity style={styles.buttonBox} onPress={() => navigation.navigate('Home')}>
              <Text style={styles.buttonText}>SignUp</Text>
            </TouchableOpacity>

          <TouchableOpacity style={styles.buttonBox} onPress={() => navigation.navigate('Login')}>
              <Text style={styles.buttonText}>Allready Have an Account? Login</Text>
            </TouchableOpacity>
        </View>
    );
}

//styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F8FAFF',
  },
  title: {
     fontSize: 40,
    fontWeight: '400',
    color: '#6366F1',
    textAlign: 'center',
    padding: 10,
    paddingTop: 40,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#9CA3AF',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    fontSize: 16,
  },

  text: {
    color: '#000000e3',
    fontSize : 25,
  },
   TermRow: {
  flexDirection: 'row',
  justifyContent: 'center',
  marginBottom: 20,
  },
  TermText:{
    color: 'rgb(11, 17, 197)'
  },
  Text:{
    fontSize: 15,
    
  },
    buttonBox: {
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
  fontSize: 16,
  fontWeight: 'bold',
  textAlign: 'center',
  },
});