// CSS Modules and global CSS declarations for TypeScript
// Allows importing .css and .module.css files without type errors

declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}
