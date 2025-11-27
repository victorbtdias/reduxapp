import { all } from 'redux-saga/effects';
import product from './product';

export default function* rootSaga() {
  const allSagas = [product()];

  yield all(allSagas);
}
