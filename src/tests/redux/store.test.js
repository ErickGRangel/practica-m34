import { configureStore } from '@reduxjs/toolkit';
import searchReducer from '../../redux/slices/searchSlice';
import libraryReducer from '../../redux/slices/librarySlice';

describe('Redux Store - Tests de configuración', () => {
  test('searchReducer inicializa con estado predeterminado', () => {
    const state = searchReducer(undefined, { type: '@@INIT' });
    expect(state).toHaveProperty('results');
    expect(state).toHaveProperty('loading');
    expect(state).toHaveProperty('error');
    expect(Array.isArray(state.results)).toBe(true);
  });

  test('libraryReducer inicializa con estado predeterminado', () => {
    const state = libraryReducer(undefined, { type: '@@INIT' });
    expect(state).toHaveProperty('library');
    expect(Array.isArray(state.library)).toBe(true);
  });

  test('Store se configura correctamente con reducers', () => {
    const store = configureStore({
      reducer: { search: searchReducer, library: libraryReducer }
    });
    
    expect(store.getState()).toHaveProperty('search');
    expect(store.getState()).toHaveProperty('library');
  });

  test('Store puede manejar preloadedState', () => {
    const preloadedState = {
      search: { results: [], loading: false, error: null },
      library: { library: [] }
    };
    
    const store = configureStore({
      reducer: { search: searchReducer, library: libraryReducer },
      preloadedState
    });
    
    const state = store.getState();
    expect(state.search.results).toEqual([]);
    expect(state.library.library).toEqual([]);
  });

  test('Multiple stores pueden coexistir', () => {
    const store1 = configureStore({
      reducer: { search: searchReducer, library: libraryReducer }
    });
    
    const store2 = configureStore({
      reducer: { search: searchReducer, library: libraryReducer }
    });
    
    expect(store1).not.toBe(store2);
    expect(store1.getState()).toEqual(store2.getState());
  });

  test('Redux state persiste a través de renders', () => {
    const preloadedState = {
      search: { 
        results: [{ idAlbum: '1', strAlbum: 'Test' }], 
        loading: false, 
        error: null 
      },
      library: { library: [] }
    };
    
    const store = configureStore({
      reducer: { search: searchReducer, library: libraryReducer },
      preloadedState
    });
    
    const state1 = store.getState();
    const state2 = store.getState();
    
    expect(state1).toEqual(state2);
  });

  test('Cada reducer mantiene su estado independiente', () => {
    const store = configureStore({
      reducer: { search: searchReducer, library: libraryReducer }
    });
    
    const searchState = store.getState().search;
    const libraryState = store.getState().library;
    
    expect(searchState).not.toBe(libraryState);
  });

  test('Store dispatch puede ser usado desde componentes', () => {
    const store = configureStore({
      reducer: { search: searchReducer, library: libraryReducer }
    });
    
    const dispatchFn = store.dispatch;
    expect(typeof dispatchFn).toBe('function');
  });

  test('Redux store subscribe functionality', () => {
    const store = configureStore({
      reducer: { search: searchReducer, library: libraryReducer }
    });
    
    const unsubscribe = store.subscribe(() => {});
    expect(typeof unsubscribe).toBe('function');
    unsubscribe();
  });

  test('Store preserva estado entre accesos', () => {
    const store = configureStore({
      reducer: { search: searchReducer, library: libraryReducer }
    });
    const state1 = store.getState();
    const state2 = store.getState();
    
    expect(state1).toEqual(state2);
  });

  test('Store tiene reducer correcto para search', () => {
    const store = configureStore({
      reducer: { search: searchReducer, library: libraryReducer }
    });
    const { search } = store.getState();
    expect(Array.isArray(search.results)).toBe(true);
    expect(typeof search.loading).toBe('boolean');
  });

  test('Store tiene reducer correcto para library', () => {
    const store = configureStore({
      reducer: { search: searchReducer, library: libraryReducer }
    });
    const { library } = store.getState();
    expect(Array.isArray(library.library)).toBe(true);
  });
});
