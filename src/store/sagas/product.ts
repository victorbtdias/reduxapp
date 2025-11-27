import { call, put, takeLatest } from 'redux-saga/effects';
import { Types } from '../ducks/product';
import * as ProductActions from '../ducks/product';

function* fetchProducts(action: any): any {
  try {
    const response: Response = yield call(() =>
      fetch('https://fakestoreapi.com/products'),
    );

    const allProducts = yield response.json();

    const { start, end } = action.payload;
    const sliced = allProducts.slice(start, end);

    yield put(ProductActions.FetchProductsSuccess(sliced));
  } catch (error: any) {
    yield put(ProductActions.FetchProductsFailure(error.message));
  }
}

export default function* () {
  yield takeLatest(Types.FETCH_PRODUCTS_REQUEST, fetchProducts);
}
