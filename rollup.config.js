import alias from "@rollup/plugin-alias";

export default args => {
  return args.configDefaultConfig.map(config => ({
    ...config,
    external,
    plugins: [
      alias({
        entries: [
          {
            find: "@seznam/compose-react-refs",
            replacement: "./src/utils/composeRefs.js"
          }
        ]
      }),
      ...config.plugins
    ]
  }));
};

// original externals: [/^mendix($|\/)/, /^react($|\/)/, /^react-dom($|\/)/, /^big.js$/]
// we want react/jsx-runtime to be outside the bundle
const external = [/^mendix($|\/)/, /^react$/, /^react-dom($|\/)/, /^big.js$/, /^react\/jsx-runtime$/];
