module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  plugins: [
    "@typescript-eslint",
  ],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
  ],
  rules: {
    "semi": "off",
    "@typescript-eslint/semi": ["error"],
    "quotes": "off",
    "@typescript-eslint/quotes": ["error"],
    "object-curly-spacing": "off",
    "@typescript-eslint/object-curly-spacing": ["error", "always"],
    "keyword-spacing": "off",
    "@typescript-eslint/keyword-spacing": ["error"],
    "comma-spacing": "off",
    "@typescript-eslint/comma-spacing": ["error"],
    "func-call-spacing": "off",
    "@typescript-eslint/func-call-spacing": ["error"],
    "type-annotation-spacing": "off",
    "@typescript-eslint/type-annotation-spacing": ["error"],
    "space-before-blocks": "off",
    "@typescript-eslint/space-before-blocks": ["error"],
    "space-infix-ops": "off",
    "@typescript-eslint/space-infix-ops": ["error"]
  }
};