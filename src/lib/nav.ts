import { createContext, useContext } from "react";

export type Route =
  | { view: "home" }
  | { view: "project"; slug: string }
  | { view: "listing"; id: string };

export type Nav = {
  goToProject: (slug: string) => void;
  goToListing: (id: string) => void;
  goHome: () => void;
};

export const NavContext = createContext<Nav>({
  goToProject: () => {},
  goToListing: () => {},
  goHome: () => {},
});

export const useNav = () => useContext(NavContext);
