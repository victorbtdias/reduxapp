export const Types = {
  FETCH_PRODUCTS_REQUEST: 'product/FETCH_PRODUCTS_REQUEST',
  FETCH_PRODUCTS_SUCCESS: 'product/FETCH_PRODUCTS_SUCCESS',
  FETCH_PRODUCTS_FAILURE: 'product/FETCH_PRODUCTS_FAILURE',
};

export interface Product {
  id: number;
  title: string;
  price: number;
}

export interface ProductState {
  loading: boolean;
  data: Product[];
  error: string | null;
}

const initialState: ProductState = {
  loading: false,
  data: [],
  error: null,
};

export default function reducer(state = initialState, action: any) {
  switch (action.type) {
    case Types.FETCH_PRODUCTS_REQUEST:
      return { ...state, loading: true, error: null };
    case Types.FETCH_PRODUCTS_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case Types.FETCH_PRODUCTS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

export function FetchProductsRequest(start: number, end: number) {
  return {
    type: Types.FETCH_PRODUCTS_REQUEST,
    payload: { start, end },
  };
}

export function FetchProductsSuccess(products: Product[]) {
  return {
    type: Types.FETCH_PRODUCTS_SUCCESS,
    payload: products,
  };
}

export function FetchProductsFailure(error: string) {
  return {
    type: Types.FETCH_PRODUCTS_FAILURE,
    payload: error,
  };
}
