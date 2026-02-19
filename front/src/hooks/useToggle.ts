/**
 * This is a generic model for the edit menu in the cards
 * @example
 * const editMenu = useEditMenu()
 * // open the menu
 * <button onClick={editMenu.open}>Edit</button>
 * // close the menu
 * <button onClick={editMenu.close}>Close</button>
 * // toggle the menu
 * <button onClick={editMenu.toggle}>Toggle</button>
 * // check if the menu is open
 * {editMenu.isOpen && (
 *  <div>
 *    <p>Menu is open</p>
 *  </div>
 * )}
 * 
 */

import { useState } from "react";

export const useToggle = () => {
    const [isOpen, setIsOpen] = useState(false);
    const open = () => setIsOpen(true);
    const close = () => setIsOpen(false);
    const toggle = () => setIsOpen(!isOpen);
    return { isOpen, open, close, toggle };
}
