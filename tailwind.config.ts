import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        accent: {
          DEFAULT: "#22c55e",
          hover: "#16a34a",
          light: "#86efac",
        },
      },
      boxShadow: {
        card: "0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)",
        "card-hover": "0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.05)",
      },
      backgroundImage: {
        "gradient-soft": "linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 40%, #f8fafc 100%)",
        "gradient-hero": "linear-gradient(160deg, #ecfdf5 0%, #f0fdf4 25%, #fdf4f3 60%, #fefce8 100%)",
        "gradient-page": "linear-gradient(180deg, #f8fafc 0%, #f0fdf4 15%, #fafafa 50%, #f0fdf4 100%)",
        "gradient-card": "linear-gradient(145deg, #ffffff 0%, #f8fdf9 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
