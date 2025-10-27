import nextPlugin from "@next/eslint-plugin-next";

export default [
  {
    ignores: [
      "node_modules/",
      ".next/",
      "dist/"
    ]
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    extends: [
      "next",
      "next/core-web-vitals"
    ],
    plugins: {
      "@next/next": nextPlugin
    },
    rules: {
      "react/no-unescaped-entities": "off"
    }
  }
];
