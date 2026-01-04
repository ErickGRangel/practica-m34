import React from 'react';
import { render } from '@testing-library/react';
import SongDetail from '../../components/SongDetail';

describe('SongDetail - Tests del componente', () => {
  test('SongDetail renderiza con información de canción', () => {
    const song = {
      id: '1',
      title: 'Test Song',
      artist: 'Test Artist',
      album: 'Test Album'
    };
    const { container } = render(<SongDetail song={song} />);
    expect(container).toBeTruthy();
  });

  test('SongDetail maneja diferentes props', () => {
    const song = {
      id: '2',
      title: 'Another Song',
      artist: 'Another Artist',
      album: 'Another Album'
    };
    const { container } = render(<SongDetail song={song} />);
    expect(container).toBeTruthy();
  });

  test('SongDetail maneja props vacías', () => {
    const { container } = render(<SongDetail song={{}} />);
    expect(container).toBeTruthy();
  });

  test('SongDetail se renderiza sin errores', () => {
    const song = { id: '3', title: 'Song', artist: 'Artist', album: 'Album' };
    const { container } = render(<SongDetail song={song} />);
    expect(container).toBeTruthy();
  });

  test('SongDetail maneja múltiples renderizaciones', () => {
    const song = { id: '4', title: 'Test', artist: 'Artist', album: 'Album' };
    const { rerender } = render(<SongDetail song={song} />);
    expect(() => {
      rerender(<SongDetail song={{ ...song, title: 'Updated' }} />);
    }).not.toThrow();
  });
});
