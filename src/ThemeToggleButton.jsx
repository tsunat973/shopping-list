import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Button() {
    const { theme , setTheme } = useContext(ThemeContext);

    return (
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            {theme === "light" ? "ダークモードへ" : "ライトモードへ"}
        </button>
    )
}

export default Button;