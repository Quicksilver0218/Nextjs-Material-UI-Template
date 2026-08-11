"use client";

import { createContext, type Dispatch, type PropsWithChildren, useContext, useReducer } from "react";

import { type IState, initialState } from "@/lib/state";
import type IAction from "@/lib/state/action";
import reducer from "@/lib/state/reducer";

const store = createContext(
  {} as { state: IState; dispatch: Dispatch<IAction> },
);

export function StateProvider({ children }: PropsWithChildren<object>) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { Provider } = store;
  return <Provider value={{ state, dispatch }}>{children}</Provider>;
};

export function useStore() {
  return useContext(store);
}