export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
    "./*.jsx",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem",
        lg: "2rem",
      },
      screens: {
        xl: "1200px",
      },
    },
    extend: {
      colors: {
        primary: "#6D5EF6",   // trynobi purple
        primaryDark: "#5849d8",
        muted: "#6b7280",
      },
      borderRadius: {
        xl: "14px",
        "2xl": "18px",
      },
      boxShadow: {
        soft: "0 10px 40px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
