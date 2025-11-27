import { combineReducers } from 'redux';
import product from './product';

const reducers = combineReducers({ product });

export default reducers;

export type RootState = ReturnType<typeof reducers>;
