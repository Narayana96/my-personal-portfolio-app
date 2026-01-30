export const applyTheme = (theme) => {
  const root = document.documentElement;

  const applyColors = (obj, prefix = "") => {
    Object.entries(obj).forEach(([key, value]) => {
      if (typeof value === "object") {
        applyColors(value, `${prefix}${key}-`);
      } else {
        root.style.setProperty(`--${prefix}${key}`, value);
      }
    });
  };

  applyColors(theme.colors);
};
