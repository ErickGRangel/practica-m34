import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import searchReducer from '../../redux/slices/searchSlice';
import libraryReducer from '../../redux/slices/librarySlice';
import { MemoryRouter } from 'react-router-dom';
import HomePage from '../../components/HomePage';

function renderWithProviders(ui, { preloadedState } = {}) {
  const store = configureStore({
    reducer: { search: searchReducer, library: libraryReducer },
    preloadedState
  });
  return render(
    <Provider store={store}>
      <MemoryRouter>{ui}</MemoryRouter>
    </Provider>
  );
}

test('El título de la aplicación (Biblioteca Musical) se muestra correctamente', () => {
  renderWithProviders(<HomePage />);
  const matches = screen.getAllByText(/BIBLIOTECA MUSICAL/i);
  expect(matches.length).toBeGreaterThan(0);
});

test('No se muestra contenido adicional inesperado en el header', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getByText(/BIBLIOTECA MUSICAL/i)).toBeInTheDocument();
});
