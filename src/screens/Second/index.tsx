import { StackScreenProps } from '@react-navigation/stack';
import React from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { AppStackParamList } from '../../routes/Routes';
import { useDispatch, useSelector } from 'react-redux';
import { FetchProductsRequest } from '../../store/ducks/product';
import { RootState } from '../../store/ducks';

type Props = StackScreenProps<AppStackParamList, 'SecondScreen'>;

const SecondScreen = ({ navigation }: Props) => {
  const dispatch = useDispatch();

  const { loading, data, error } = useSelector(
    (state: RootState) => state.product,
  );

  const handleFechProducts = () => {
    dispatch(FetchProductsRequest(5, 10));
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : error ? (
        <Text>Erro: {error}</Text>
      ) : (
        <>
          <Text>Segunda Página</Text>
          <Button
            title="Buscar produtos"
            onPress={() => handleFechProducts()}
          />
          <FlatList
            data={data}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={{ padding: 20, borderBottomWidth: 1 }}>
                <Text>
                  {item.id} - {item.title}
                </Text>
                <Text>R$ {item.price}</Text>
              </View>
            )}
          />
          <View style={styles.buttons}>
            <Button
              title="1"
              onPress={() => navigation.navigate('HomeScreen')}
            />
            <Button
              title="2"
              onPress={() => navigation.navigate('SecondScreen')}
            />
            <Button
              title="3"
              onPress={() => navigation.navigate('ThirdScreen')}
            />
          </View>
        </>
      )}
    </View>
  );
};

export default SecondScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 80,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    gap: 30,
  },
});
