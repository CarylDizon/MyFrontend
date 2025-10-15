import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,                    
    justifyContent: 'center',   
    alignItems: 'center',       
    backgroundColor: '#a7c595ff', 
    padding: 20,
  },
  text: {
    fontSize: 20,
    color: '#25776cff',
    backgroundColor: '#83c49cff',
    paddingLeft: 10,
    paddingRight: 10,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.2)',
    boxSizing: 'border-box',
    borderRadius: 8,
    marginBottom: 20,
    paddingTop: 15,
    paddingBottom: 15,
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


