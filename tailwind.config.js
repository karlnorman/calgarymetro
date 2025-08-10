/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        peach: "#f9dcc4",
        rosepink: "#f4b6c2",
        deepblue: "#001f54",
        gold: "#ffd700",
        spacing: {
          30: "7.5rem",
        },
      },
    },
  },
  plugins: [],
};
