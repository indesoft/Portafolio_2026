export type TagVariant =
  | "three"
  | "websockets"
  | "react"
  | "redis"
  | "gray"
  | "html"
  | "css"
  | "javascript"
  | "node"
  | "next"
  | "kubernetes"
  | "postgresql"
  | "ogl"
  | "glsl"
  | "laravel"
  | "tailwind"
  | "docker"
  | "livewire"
  | "bi"
  | "etl"
  | "data-architecture"
  | "postgis"
  | "georeferencing";

export const tagLabels = {
  three: "Three.js",
  websockets: "WebSockets",
  react: "React",
  redis: "Redis",
  gray: "Gray",
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  node: "Node.js",
  next: "Next.js",
  kubernetes: "Kubernetes",
  postgresql: "PostgreSQL",
  ogl: "OGL.js",
  glsl: "GLSL",
  laravel: "Laravel",
  tailwind: "Tailwind CSS",
  docker: "Docker",
  livewire: "Livewire",
  bi: "BI",
  etl: "ETL",
  "data-architecture": "Arquitectura de Datos",
  postgis: "PostgreSQL (PostGIS)",
  georeferencing: "Georreferenciación",
} as const satisfies Record<TagVariant, string>;
