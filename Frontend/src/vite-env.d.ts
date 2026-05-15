/// <reference types="vite/client" />

declare module "*.scss" {
  const content: Record<string, any>;
  export default content;
}

declare module "*.css" {
  const content: Record<string, any>;
  export default content;
}
