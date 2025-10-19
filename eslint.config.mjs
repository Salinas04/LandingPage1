import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
});

const eslintConfig = [
    ...compat.extends("next/core-web-vitals", "next/typescript"),
    {
        ignores: [
            "node_modules/**",
            ".next/**",
            "out/**",
            "build/**",
            "next-env.d.ts",
        ],
        rules: {
            "react/no-unescaped-entities": "off",
            "@typescript-eslint/no-unused-vars": "off",
            "react/react-in-jsx-scope": "off",
            "react/prop-types": "off",
            "no-console": "off",
            "no-unused-vars": "off",
            "no-undef": "off",
            "no-extra-semi": "off",
            "no-debugger": "warn",
            "no-empty": "warn",
            "@next/next/no-img-element": "warn",
        },
    },
];

export default eslintConfig;

