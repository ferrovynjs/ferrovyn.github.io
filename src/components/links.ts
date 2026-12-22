export const links = {
  ferrovyn: "https://ferrovyn.com",
  docs: "https://ferrovyn.com/developers/docs/",
  applications: "https://ferrovyn.com/developers/applications/",
  github: "https://github.com/ferrovynjs",
  library: "https://github.com/ferrovynjs/ferrovyn.js",
};

/** A file in public/, which GitHub Pages may serve from a sub-folder. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
