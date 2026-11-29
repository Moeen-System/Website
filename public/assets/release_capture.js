export const captureFilename = (version, locale, theme) => `${version.replaceAll(/[.+-]/g, '_')}_${locale}_${theme}.webp`;
