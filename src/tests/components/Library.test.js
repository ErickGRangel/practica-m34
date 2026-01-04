import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import libraryReducer from '../../redux/slices/librarySlice';
import Library from '../../components/Library';

function renderWithStore(ui, { preloadedState } = {}) {
  const store = configureStore({ reducer: { library: libraryReducer }, preloadedState });
  return { ...render(<Provider store={store}>{ui}</Provider>), store };
}

test('La biblioteca vacía muestra el mensaje correspondiente', () => {
  renderWithStore(<Library />, { preloadedState: { library: { library: [] } } });
  expect(screen.getByText(/Tu biblioteca está vacía./i)).toBeInTheDocument();
});

test('La lista de canciones se muestra y permite eliminar', () => {
  const preloaded = {
    library: { library: [{ id: 'a1', title: 'Song A', artist: 'Artist A', album: 'Album A' }] }
  };
  const { store } = renderWithStore(<Library />, { preloadedState: preloaded });
  expect(screen.getByText(/Song A/i)).toBeInTheDocument();
  const btn = screen.getByText(/Eliminar/i);
  fireEvent.click(btn);
  const state = store.getState();
  expect(state.library.library).toHaveLength(0);
});
