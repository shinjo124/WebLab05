import { evidenceSeed } from '../data/evidenceSeed.js';
import { createContext, useContext, useEffect, useReducer } from 'react';

export const initialState = {
  theme: 'dark',
  activeRoom: null,
  evidenceList: evidenceSeed,
  filterTag: '',
  currentPage: 1,
  pageSize: 6,
};

export function appReducer(state, action) {
  switch (action.type) {
    case 'SET_THEME': return { ...state, theme: action.payload };
    case 'SET_ACTIVE_ROOM': return { ...state, activeRoom: action.payload };
    case 'SET_EVIDENCE_LIST': return { ...state, evidenceList: action.payload };
    case 'SET_FILTER_TAG': return { ...state, filterTag: action.payload };
    case 'SET_CURRENT_PAGE': return { ...state, currentPage: action.payload };
    case 'SET_PAGE_SIZE': return { ...state, pageSize: action.payload };
    default: return state;
  }
}

export const AppStateContext = createContext(null);
export const AppDispatchContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const { theme } = state;
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  return useContext(AppStateContext);
}

export function useAppDispatch() {
  return useContext(AppDispatchContext);
}
