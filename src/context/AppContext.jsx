import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: {
    preferences: {
      dietary: [],
      ingredients: [],
    },
    savedSnacks: [],
    scanHistory: [],
  },
  currentScan: null,
  recommendations: [],
  nearbyStores: [],
  location: null,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER_PREFERENCES':
      return {
        ...state,
        user: {
          ...state.user,
          preferences: action.payload,
        },
      };
    case 'SET_CURRENT_SCAN':
      return {
        ...state,
        currentScan: action.payload,
      };
    case 'SET_RECOMMENDATIONS':
      return {
        ...state,
        recommendations: action.payload,
      };
    case 'ADD_TO_SCAN_HISTORY':
      return {
        ...state,
        user: {
          ...state.user,
          scanHistory: [action.payload, ...state.user.scanHistory.slice(0, 9)],
        },
      };
    case 'SAVE_SNACK':
      return {
        ...state,
        user: {
          ...state.user,
          savedSnacks: [...state.user.savedSnacks, action.payload],
        },
      };
    case 'REMOVE_SAVED_SNACK':
      return {
        ...state,
        user: {
          ...state.user,
          savedSnacks: state.user.savedSnacks.filter(snack => snack.id !== action.payload),
        },
      };
    case 'SET_LOCATION':
      return {
        ...state,
        location: action.payload,
      };
    case 'SET_NEARBY_STORES':
      return {
        ...state,
        nearbyStores: action.payload,
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}