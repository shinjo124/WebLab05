import { describe, expect, it } from 'vitest';
import { appReducer, initialState } from './AppProvider.jsx';

describe('appReducer', () => {
  it.each([
    ['SET_THEME', 'theme', 'light'],
    ['SET_ACTIVE_ROOM', 'activeRoom', 'room-a'],
    ['SET_EVIDENCE_LIST', 'evidenceList', [{ _id: '1' }]],
    ['SET_FILTER_TAG', 'filterTag', 'Himass'],
    ['SET_CURRENT_PAGE', 'currentPage', 2],
    ['SET_PAGE_SIZE', 'pageSize', 12],
  ])('%s updates %s without mutating state', (type, key, payload) => {
    const state = Object.freeze({ ...initialState });
    expect(appReducer(state, { type, payload })).toEqual({ ...state, [key]: payload });
  });
  it('returns the original state for unknown actions', () => {
    expect(appReducer(initialState, { type: 'UNKNOWN' })).toBe(initialState);
  });
});
