module.exports = {
  content: ["./src/**/*.{html,js,ts,jsx,tsx,vue,svelte}", "./app/**/*.{html,js,ts,jsx,tsx,vue,svelte}", "./index.html"],
  defaultExtractor: (content) => content.match(/[A-Za-z0-9_:/@.%+-]+/g) || [],
  safelist: {
    standard: [
      /^nyx-(?:is-|has-)/, /^(?:is|has)-/,
      /^nyx-(?:toast|modal|offcanvas|dropdown|combobox|tabs|navbar|carousel|tree|accordion|spinner|skeleton|placeholder)(?:__|--|-)/,
      /^nyx-visually-hidden$/,
    ],
  },
};
