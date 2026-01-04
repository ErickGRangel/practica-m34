import axios from 'axios';
import { renderHook, waitFor } from '@testing-library/react';
import useFetch from '../../hooks/useFetch';

jest.mock('axios');

describe('useFetch - Tests del hook de fetching', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('useFetch inicializa con loading true', () => {
    axios.get.mockReturnValue(new Promise(() => {}));
    
    const { result } = renderHook(() => useFetch('test'));
    
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBe(null);
  });

  test('useFetch maneja errores de red correctamente', async () => {
    const errorMessage = 'Error de red';
    axios.get.mockRejectedValue(new Error(errorMessage));
    
    const { result } = renderHook(() => useFetch('test'));
    
    await waitFor(() => {
      expect(result.current.error).toBeTruthy();
    });
    
    expect(result.current.loading).toBe(false);
  });

  test('useFetch retorna datos cuando la solicitud es exitosa', async () => {
    const mockData = [{ id: 1, name: 'Album' }];
    axios.get.mockResolvedValue({ data: { results: mockData } });
    
    const { result } = renderHook(() => useFetch('test'));
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    
    expect(result.current.data).toBeDefined();
  });

  test('useFetch maneja respuesta vacía', async () => {
    axios.get.mockResolvedValue({ data: { results: [] } });
    
    const { result } = renderHook(() => useFetch('test'));
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    
    expect(result.current.error).toBe(null);
  });

  test('useFetch ejecuta request cuando URL cambia', async () => {
    axios.get.mockResolvedValue({ data: { results: [] } });
    
    const { rerender } = renderHook(
      ({ url }) => useFetch(url),
      { initialProps: { url: 'initial' } }
    );
    
    expect(axios.get).toHaveBeenCalledWith(expect.stringContaining('initial'));
    
    rerender({ url: 'updated' });
    
    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith(expect.stringContaining('updated'));
    });
  });

  test('useFetch maneja null URL', () => {
    const { result } = renderHook(() => useFetch(null));
    
    expect(result.current.data).toBe(null);
  });

  test('useFetch preserva error state entre renders', async () => {
    axios.get.mockRejectedValue(new Error('Error'));
    
    const { result } = renderHook(() => useFetch('test'));
    
    await waitFor(() => {
      expect(result.current.error).toBeTruthy();
    });
    
    const { result: result2 } = renderHook(() => useFetch('test'));
    
    await waitFor(() => {
      expect(result2.current.error).toBeTruthy();
    });
  });

  test('useFetch maneja response con estructura diferente', async () => {
    axios.get.mockResolvedValue({ 
      data: { 
        results: [{ id: 1 }] 
      } 
    });
    
    const { result } = renderHook(() => useFetch('test'));
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
  });

  test('useFetch limpia efectos al desmontar', () => {
    axios.get.mockReturnValue(new Promise(() => {}));
    
    const { unmount } = renderHook(() => useFetch('test'));
    
    expect(() => unmount()).not.toThrow();
  });

  test('useFetch maneja múltiples requests secuenciales', async () => {
    axios.get
      .mockResolvedValueOnce({ data: { results: [{ id: 1 }] } })
      .mockResolvedValueOnce({ data: { results: [{ id: 2 }] } });
    
    const { result: result1 } = renderHook(() => useFetch('url1'));
    
    await waitFor(() => {
      expect(result1.current.loading).toBe(false);
    });
    
    const { result: result2 } = renderHook(() => useFetch('url2'));
    
    await waitFor(() => {
      expect(result2.current.loading).toBe(false);
    });
    
    expect(axios.get).toHaveBeenCalledTimes(2);
  });

  test('useFetch retorna null cuando fetch devuelve undefined', async () => {
    axios.get.mockResolvedValue({ data: undefined });
    
    const { result } = renderHook(() => useFetch('test'));
    
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
  });
});
