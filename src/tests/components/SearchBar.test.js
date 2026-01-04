import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../../components/SearchBar';

test('El input de búsqueda se renderiza y acepta texto', () => {
  const handleChange = jest.fn();
  const handleSubmit = jest.fn((e) => e.preventDefault());
  render(<SearchBar value="" onChange={handleChange} onSubmit={handleSubmit} />);

  const input = screen.getByPlaceholderText(/Ej. Coldplay, Oasis.../i);
  fireEvent.change(input, { target: { value: 'Coldplay' } });
  expect(handleChange).toHaveBeenCalledWith('Coldplay');

  const button = screen.getByRole('button', { name: /buscar/i });
  fireEvent.click(button);
  expect(handleSubmit).toHaveBeenCalled();
});

test('El input de búsqueda se renderiza correctamente', () => {
  render(<SearchBar value="" onChange={() => {}} onSubmit={() => {}} />);
  expect(screen.getByPlaceholderText(/Ej. Coldplay, Oasis.../i)).toBeInTheDocument();
});

test('El usuario puede escribir y el valor cambia', () => {
  const handleChange = jest.fn();
  render(<SearchBar value="" onChange={handleChange} onSubmit={() => {}} />);
  const input = screen.getByPlaceholderText(/Ej. Coldplay, Oasis.../i);
  fireEvent.change(input, { target: { value: 'Oasis' } });
  expect(handleChange).toHaveBeenCalledWith('Oasis');
});

test('La función de búsqueda se ejecuta al enviar el formulario', () => {
  const handleSubmit = jest.fn((e) => e.preventDefault());
  render(<SearchBar value="" onChange={() => {}} onSubmit={handleSubmit} />);
  const button = screen.getByText(/Buscar/i);
  fireEvent.click(button);
  expect(handleSubmit).toHaveBeenCalled();
});
