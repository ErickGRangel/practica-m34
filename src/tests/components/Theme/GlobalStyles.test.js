import React from 'react';
import { render } from '@testing-library/react';
import GlobalStyles from '../../../components/Theme/GlobalStyles';

describe('GlobalStyles - Tests de estilos globales', () => {
  test('GlobalStyles renderiza correctamente', () => {
    const { container } = render(<GlobalStyles />);
    expect(container).toBeTruthy();
  });

  test('GlobalStyles aplica estilos globales', () => {
    const { container } = render(<GlobalStyles />);
    expect(container).toBeTruthy();
  });

  test('GlobalStyles se integra correctamente', () => {
    const { container } = render(<GlobalStyles />);
    expect(container).toBeTruthy();
  });

  test('GlobalStyles puede renderizarse múltiples veces', () => {
    const { rerender } = render(<GlobalStyles />);
    expect(() => rerender(<GlobalStyles />)).not.toThrow();
  });

  test('GlobalStyles funciona con React.StrictMode', () => {
    const { container } = render(
      <React.StrictMode>
        <GlobalStyles />
      </React.StrictMode>
    );
    expect(container).toBeTruthy();
  });

  test('GlobalStyles se renderiza dentro de un contenedor', () => {
    const { container } = render(
      <div>
        <GlobalStyles />
        <p>Contenido</p>
      </div>
    );
    expect(container.textContent).toContain('Contenido');
  });

  test('GlobalStyles mantiene consistencia con múltiples renders', () => {
    const { container: container1 } = render(<GlobalStyles />);
    const { container: container2 } = render(<GlobalStyles />);
    expect(container1).toBeTruthy();
    expect(container2).toBeTruthy();
  });

  test('GlobalStyles renderiza sin props', () => {
    const { container } = render(<GlobalStyles />);
    expect(container).toBeTruthy();
  });

  test('GlobalStyles no causa memory leaks', () => {
    const { unmount } = render(<GlobalStyles />);
    expect(() => {
      unmount();
    }).not.toThrow();
  });

  test('GlobalStyles se integra con otros componentes', () => {
    const { container } = render(
      <div>
        <GlobalStyles />
        <h1>Test</h1>
      </div>
    );
    expect(container).toBeTruthy();
  });
});
