import { useReducer, useState, useEffect } from "react";
import { reducer } from "./reducer";
import { ThemeContext } from "./ThemeContext";
import Button from "./ThemeToggleButton";



function App() {
  const [theme, setTheme] = useState("light");
  const [items, dispatch] = useReducer(reducer, [], () => {
    const saved = localStorage.getItem("shopping-list");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem("shopping-list", JSON.stringify(items));
  }, [items]);


  const handleAdd = () => {
    dispatch({ type: "ADD", text: text })
    setText("");
  }
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div style={{
        backgroundColor: theme === "dark" ? "#222" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        minHeight: "100vh"
      }}>
        <h1>買い物リスト</h1>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button onClick={handleAdd}>追加</button>

        <ul>
          {items.map(item => (
            <li key={item.id}>
              <span style={{ textDecoration: item.completed ? "line-through" : "none" }}>
                {item.text}
              </span>
              <input type="checkbox" checked={item.completed} onChange={() => dispatch({ type: "TOGGLE", id: item.id })} />
              <button onClick={() => dispatch({ type: "DELETE", id: item.id })}>削除</button>
            </li>
          ))
          }
        </ul>
        <Button />

      </div>
    </ThemeContext.Provider>

  );
}

export default App;