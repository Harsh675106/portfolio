/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#050806",
          2: "#0a0f0c",
          3: "#111914",
          4: "#18221b",
        },
        fg: {
          DEFAULT: "#e8f2eb",
          muted: "#93a398",
          dim: "#5d6b62",
        },
        accent: {
          DEFAULT: "#3cf08f",
          soft: "#a9f7cb",
          deep: "#0d3a23",
          ink: "#03130a",
        },
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', "Impact", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      maxWidth: {
        shell: "1440px",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-quart": "cubic-bezier(0.76, 0, 0.24, 1)",
      },
    },
  },
  plugins: [],
};
