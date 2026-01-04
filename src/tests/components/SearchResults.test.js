import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import libraryReducer from '../../redux/slices/librarySlice';
import SearchResults from '../../components/SearchResults';
import { MemoryRouter } from 'react-router-dom';

function renderWithStore(ui, { preloadedState } = {}) {
  const store = configureStore({ reducer: { library: libraryReducer }, preloadedState: preloadedState || { library: { library: [] } } });
  return { store, ...render(<Provider store={store}><MemoryRouter>{ui}</MemoryRouter></Provider>) };
}

const sampleAlbum = {
  idAlbum: '123',
  strAlbum: 'Test Album',
  strArtist: 'Test Artist',
  strAlbumThumb: '',
  intYearReleased: '2020'
};

test('Renderiza datos del álbum y agrega a la biblioteca al hacer clic', () => {
  const { store } = renderWithStore(<SearchResults album={sampleAlbum} />);

  expect(screen.getByText(/Test Album/i)).toBeInTheDocument();
  expect(screen.getByText(/Test Artist/i)).toBeInTheDocument();

  const addBtn = screen.getByRole('button', { name: /agregar a mi biblioteca/i });
  fireEvent.click(addBtn);

  const state = store.getState();
  expect(state.library.library).toHaveLength(1);
  expect(state.library.library[0].id).toBe('123');
});

test('La lista de canciones se renderiza con datos simulados y muestra información', () => {
  const album = { idAlbum: '1', strAlbum: 'Test Album', strArtist: 'Artist', strAlbumThumb: '' };
  renderWithStore(<SearchResults album={album} />);
  expect(screen.getByText(/Test Album/i)).toBeInTheDocument();
  expect(screen.getByText(/Artist/i)).toBeInTheDocument();
});

test('El botón agregar ejecuta la acción y actualiza la store', () => {
  const album = { idAlbum: '2', strAlbum: 'Album Two', strArtist: 'Someone', strAlbumThumb: '' };
  const { store } = renderWithStore(<SearchResults album={album} />);
  const button = screen.getByText(/Agregar a mi biblioteca/i);
  fireEvent.click(button);
  const state = store.getState();
  expect(state.library.library).toHaveLength(1);
  expect(state.library.library[0].title).toBe('Album Two');
});
