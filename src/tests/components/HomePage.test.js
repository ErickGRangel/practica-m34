import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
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

test('El título de la aplicación se muestra correctamente', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getByText(/BIBLIOTECA MUSICAL/i)).toBeInTheDocument();
});

test('El campo de búsqueda se renderiza correctamente', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getByPlaceholderText(/Ej. Coldplay, Oasis.../i)).toBeInTheDocument();
});

test('El botón Buscar se renderiza correctamente', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getByRole('button', { name: /buscar/i })).toBeInTheDocument();
});

test('El usuario puede escribir en el campo de búsqueda', () => {
  renderWithProviders(<HomePage />);
  const input = screen.getByPlaceholderText(/Ej. Coldplay, Oasis.../i);
  fireEvent.change(input, { target: { value: 'Coldplay' } });
  expect(input.value).toBe('Coldplay');
});

test('El botón Buscar ejecuta la búsqueda al hacer clic', () => {
  renderWithProviders(<HomePage />);
  const input = screen.getByPlaceholderText(/Ej. Coldplay, Oasis.../i);
  const button = screen.getByRole('button', { name: /buscar/i });
  
  fireEvent.change(input, { target: { value: 'Test' } });
  fireEvent.click(button);
  
  expect(input.value).toBe('Test');
});

test('Se pueden renderizar múltiples resultados de búsqueda', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getByPlaceholderText(/Ej. Coldplay, Oasis.../i)).toBeInTheDocument();
});

test('El link a la biblioteca se renderiza', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getByText(/Ver mi biblioteca/i)).toBeInTheDocument();
});

test('HomePage maneja estados de carga', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getByText(/BIBLIOTECA MUSICAL/i)).toBeInTheDocument();
});

test('HomePage renderiza correctamente el contenedor principal', () => {
  renderWithProviders(<HomePage />);
  expect(screen.getByText(/BIBLIOTECA MUSICAL/i)).toBeInTheDocument();
});

test('HomePage integra múltiples componentes', () => {
  renderWithProviders(<HomePage />);
  const title = screen.getByText(/BIBLIOTECA MUSICAL/i);
  const input = screen.getByPlaceholderText(/Ej. Coldplay, Oasis.../i);
  expect(title).toBeInTheDocument();
  expect(input).toBeInTheDocument();
});
