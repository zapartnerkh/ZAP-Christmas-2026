import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pine: "#0F4D36",
        "pine-deep": "#082D20",
        "christmas-red": "#C81D32",
        "christmas-gold": "#F0B93A",
        midnight: "#0B1633",
        snow: "#FFFDF7"
      },
      fontFamily: {
        sans: ["Arial", "Noto Sans JP", "Microsoft YaHei", "PingFang SC", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
