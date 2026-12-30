module.exports = [
  {
    rules: {
      "no-unused-vars": "error",
      "no-undef": "error"
    },
    languageOptions: {
      globals: {
        module: "readonly",
        require: "readonly"
      }
    }
  }
];
