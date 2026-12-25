// Minimal stub for the i18next peer dependency of @railmapgen/rmg-runtime.
// rmg-runtime only references i18next inside I18nBuilder, which this static Hexo blog does not use.
// Aliasing i18next here avoids bundling unused runtime i18n code into every blog page.
export default {};
