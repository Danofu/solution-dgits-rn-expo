import { StyleSheet,  View, Button, Text} from 'react-native';
import React, {useRef, useState} from "react";

function Spacer(): React.ReactElement {
  return <View style={styles.spacer} />
}

const initialCount = 0;

export default function HomeScreen() {
  const prevCountRef = useRef<number>(initialCount);
  const [countChanged, setCountChanged] = useState(false);
  const [currentCount, setCurrentCount] = useState(initialCount);

  const incrementHandler = (): void => {
    setCurrentCount((prevCount) => (prevCount + 1));
    setCountChanged(((prevCountChanged) => !prevCountChanged))
  }

  const getPreviousHandler = (): void => {
    console.log(prevCountRef.current);
    prevCountRef.current = currentCount;
    setCountChanged(((prevCountChanged) => !prevCountChanged))
  }

  return (
    <View style={styles.rootView}>
      <Text style={styles.text}>{currentCount}</Text>
      <Spacer />
      <View style={styles.button}>
        <Button disabled={countChanged} onPress={incrementHandler} title="Button 1" />
      </View>
      <View style={{...styles.button2Wrapper, ...styles.button}}>
        <Button disabled={!countChanged} onPress={getPreviousHandler} color="#f00" title="Button 2" />
      </View>
      <Spacer />
    </View>
  );
}

const styles = StyleSheet.create({
  rootView: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    height: '100%'
  },
  text: {
    textAlign: 'center',
  },
  button: {
    flexShrink: 0,
  },
  button2Wrapper: {
    marginTop: 20,
  },
  spacer: {
    flexGrow: 1,
  }
});
