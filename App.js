import ColorChangeApp from "./ColorChangeApp.js";
import CounterApp from './CounterApp.js';
import {SafeAreaView,StyleSheet} from 'react-native';

export default function App(){
  
  return(
    <SafeAreaView style={styles.container}>
      <CounterApp/>
      <ColorChangeApp/>
    </SafeAreaView>
    )
}

const styles = StyleSheet.create({
  container:{
    flex:1
  }
});