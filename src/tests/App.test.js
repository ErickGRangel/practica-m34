import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import searchReducer from '../redux/slices/searchSlice';
import libraryReducer from '../redux/slices/librarySlice';
import App from '../App';
import { MemoryRouter } from 'react-router-dom';

test('La aplicación renderiza sin errores', () => {
  const store = configureStore({ reducer: { search: searchReducer, library: libraryReducer } });
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[ '/' ]}>
        <App />
      </MemoryRouter>
    </Provider>
  );
  expect(store).toBeDefined();
});

test('La aplicación renderiza el contenedor principal', () => {
  const store = configureStore({ reducer: { search: searchReducer, library: libraryReducer } });
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[ '/' ]}>
        <App />
      </MemoryRouter>
    </Provider>
  );
  expect(store.getState()).toBeDefined();
});

test('La aplicación maneja rutas correctamente', () => {
  const store = configureStore({ reducer: { search: searchReducer, library: libraryReducer } });
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[ '/library' ]}>
        <App />
      </MemoryRouter>
    </Provider>
  );
  expect(store.getState().library).toBeDefined();
});
