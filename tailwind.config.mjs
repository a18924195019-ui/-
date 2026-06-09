export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7f5",
          100: "#d7ebe6",
          600: "#177366",
          700: "#105d54",
          900: "#123b39"
        },
        ink: "#172321",
        line: "#dbe3e0"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};
