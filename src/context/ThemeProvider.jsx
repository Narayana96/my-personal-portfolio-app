import { useEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";
import { applyTheme } from "../utils/applyTheme";
import dracula from "../themes/dracula";

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(dracula);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
