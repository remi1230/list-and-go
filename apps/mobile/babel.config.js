module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      ["module-resolver", {
        root: ["./"],
        alias: {
          utils: "../../packages/utils",
          features: "../../packages/features"
        }
      }],
      "expo-router/babel"
    ]
  };
};