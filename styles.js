import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,                    
    justifyContent: 'center',   
    alignItems: 'center',       
    backgroundColor: '#b0c4b1', 
    padding: 20,
  },
  text: {
    fontSize: 20,
    color: '#386066ff',
    marginBottom: 20,
    paddingTop: 15,
    alignItems: 'center',
    fontWeight: 'bold',
    fontFamily:'serif',
  },
  button: {
    backgroundColor: '#edafb8', 
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8, 
    alignItems: 'center',
  },
  buttonText: {
    color: '#f7e1d7',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});


