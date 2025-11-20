// 임시 파일입니다.
import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/core/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>LoginScreen</Text>
      <Button
        title="Go to Record"
        onPress={() => navigation.navigate('Record')}
      />
      <Button
        title="Go to Draw"
        onPress={() => navigation.navigate('Draw')}
      />
      <Button
        title="Go to Archive"
        onPress={() => navigation.navigate('Archive')}
      />
    </View>
  );
};

export default LoginScreen;
