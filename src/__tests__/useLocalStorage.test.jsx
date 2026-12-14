import { act, renderHook } from '@testing-library/react';
import useLocalStorage from '../hooks/useLocalStorage';

beforeEach(() => localStorage.clear());

describe('useLocalStorage', () => {
  it('returns the initial value when nothing is saved', () => {
    const { result } = renderHook(() => useLocalStorage('k', { n: 1 }));
    expect(result.current[0]).toEqual({ n: 1 });
  });

  it('reads an existing saved value instead of the initial one', () => {
    localStorage.setItem('k', JSON.stringify(['saved']));
    const { result } = renderHook(() => useLocalStorage('k', []));
    expect(result.current[0]).toEqual(['saved']);
  });

  it('writes updates to localStorage, including functional updates', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0));
    act(() => result.current[1]((prev) => prev + 2));
    expect(result.current[0]).toBe(2);
    expect(JSON.parse(localStorage.getItem('count'))).toBe(2);
  });

  it('falls back to the initial value when stored JSON is corrupt', () => {
    localStorage.setItem('bad', '{not json');
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const { result } = renderHook(() => useLocalStorage('bad', 'fallback'));
    expect(result.current[0]).toBe('fallback');
    spy.mockRestore();
  });
});
