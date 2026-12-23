import {
  cloneElement,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { useOutsideClick } from "../hooks/useOutsideClick";
const MenusContext = createContext();

function Menus({ children }) {
  const [openId, setOpenId] = useState("");
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const closeMenu = useCallback(() => setOpenId(""), []);
  const toggleMenu = useCallback((id) => {
    setOpenId((currentOpenId) => {
      if (currentOpenId === id) {
        return "";
      } else {
        return id;
      }
    });
  }, []);
  return (
    <MenusContext.Provider
      value={{
        openId,
        menuPosition,
        setMenuPosition,
        closeMenu,
        toggleMenu,
      }}
    >
      {children}
    </MenusContext.Provider>
  );
}

function Toggle({ children, id }) {
  const { toggleMenu, setMenuPosition } = useContext(MenusContext);
  function handleToggle(e) {
    const rect = e.target.closest("button").getBoundingClientRect();
    setMenuPosition({
      x: rect.x,
      y: rect.bottom + 8,
    });
    toggleMenu(id);
  }
  return cloneElement(children, { onClick: (e) => handleToggle(e) });
}

function Button({ children, onClick }) {
  const { closeMenu } = useContext(MenusContext);
  function handleClick() {
    onClick();
    closeMenu();
  }
  return cloneElement(children, { onClick: () => handleClick() });
}

function Menu({ children, id }) {
  const { closeMenu } = useContext(MenusContext);
  const { containerRef } = useOutsideClick(closeMenu);
  const { openId, menuPosition } = useContext(MenusContext);
  useEffect(() => {
    if (openId !== id) return;

    function handleScrollOrResize() {
      closeMenu();
    }

    document.addEventListener("scroll", handleScrollOrResize, true);

    window.addEventListener("resize", handleScrollOrResize);

    return () => {
      document.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [closeMenu, openId, id]);
  if (id !== openId) return null;
  return createPortal(
    cloneElement(children, { position: menuPosition, ref: containerRef }),
    document.body,
  );
}
Menus.Toggle = Toggle;
Menus.Button = Button;
Menus.Menu = Menu;

export default Menus;
