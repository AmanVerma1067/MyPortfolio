import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTypeScript from "eslint-config-next/typescript"

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  // Unmodified shadcn components and their generated hooks are outside the app lint scope.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "components/ui/**", "hooks/use-mobile.tsx", "hooks/use-toast.ts"]),
])
