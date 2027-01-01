import {View , Text ,TextInput , TouchableOpacity ,StyleSheet} from "react-native";

export default function LoginScreen({navigation}) {
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Sign in to continue to UniCrowd</Text>
            
            <Text style={styles.text}>Email / SID</Text>
            <TextInput style={styles.input} placeholder="your.email@example.com" />
            <Text style={styles.text}>Password</Text>
            <TextInput style={styles.input} placeholder="Password" secureTextEntry />

            <View style={styles.optionsRow}>
              <Text style={styles.rememberText}>☐ Remember Me</Text>
              <Text style={styles.forgotText}>Forgot Password ?</Text>
            </View>
           

            <TouchableOpacity style={styles.buttonBox} onPress={() => navigation.navigate('Home')}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonBox} onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.buttonText}>Create Account</Text>
            </TouchableOpacity>

             
            <Text style={styles.orText}>──────────────── OR ────────────────</Text> 
            <Text style={styles.GFBLabel}>Sign in using your account with</Text>

            <View style={styles.GFBRow}>
              <TouchableOpacity style={styles.GFBButton}>
                <Text style={styles.GFBButtonText}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.GFBButton}>
                <Text style={styles.GFBButtonText}>Facebook</Text>
              </TouchableOpacity>
            </View>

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
  subtitle: {
    fontSize: 25,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
    
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#9CA3AF',
    borderRadius: 15,
    padding: 12,
    marginBottom: 30,
    fontSize: 16,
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
    fontSize: 22,
    fontWeight: 'bold',
  },
  text: {
    color: '#000000e3',
    fontSize : 25,
  },
  optionsRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 20,
  },
  rememberText: {
    fontSize: 18,
    color: '#111827',
  },
  forgotText: {
    fontSize: 18,
    color: '#2563EB',
  },
  orText: {
  textAlign: 'center',
  color: '#9CA3AF',
  marginTop: 16,
  marginBottom: 8,
  fontSize: 15,
  },
  GFBLabel: {
    textAlign: 'center',
    color: '#374151',
    fontSize: 18,
    marginBottom: 12,
  },
  GFBRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  GFBButton: {
    backgroundColor: '#acb7cb',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 29,
  },
  GFBButtonText: {                  //GFB - google and facebook
    color: '#111827',
    fontSize: 20,
    fontWeight: '500',
  },
});