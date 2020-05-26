// import React from 'react';
// import { StyleSheet, Text, View } from 'react-native';
//
// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.tsx to start working on your app!</Text>
//     </View>
//   );
// }
//
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   }, 
// });


import React from 'react';
import * as eva from '@eva-design/eva';
import {ApplicationProvider, Button, Layout, Text} from '@ui-kitten/components';

const HomeScreen = () => (
    <Layout style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Layout style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Button>HOME</Button>
        </Layout>
    </Layout>
);

export default () => (
    <ApplicationProvider {...eva} theme={eva.light}>
      <HomeScreen />
    </ApplicationProvider>
);
