import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function writeNextAppFiles(root, appName, isStatic, query) {
    for (const file of [
        'index.html',
        'vite.config.mjs',
        'src/main.tsx',
        'src/vite-env.d.ts',
    ]) {
        rmSync(join(root, file), { force: true });
    }
    const app = join(root, 'src/app');
    mkdirSync(app, { recursive: true });
    writeFileSync(join(root, 'next-env.d.ts'), nextEnvTypes());
    if (isStatic) writeFileSync(join(root, 'next.config.mjs'), nextConfig());
    writeFileSync(join(root, 'eslint.config.mjs'), nextEslintConfig());
    writeFileSync(join(root, 'tsconfig.json'), nextTsconfig());
    writeFileSync(join(app, 'layout.tsx'), nextLayout(appName, query));
    writeFileSync(
        join(app, 'page.tsx'),
        `import type { JSX } from 'react';

import { App } from '@/components/App';

export default function HomePage(): JSX.Element {
    return <App />;
}
`
    );
    if (query)
        writeFileSync(
            join(app, 'providers.tsx'),
            `'use client';

import { useState } from 'react';
import type { JSX, PropsWithChildren } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export function Providers({ children }: PropsWithChildren): JSX.Element {
    const [client] = useState(() => new QueryClient());

    return (
        <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
}
`
        );
}

function nextEnvTypes() {
    return `/// <reference types="next" />
/// <reference types="next/image-types/global" />

// This file should not be edited.
`;
}

function nextConfig() {
    return `/** @type {import("next").NextConfig} */
const nextConfig = {
    distDir: './dist',
    output: 'export',
};

export default nextConfig;
`;
}

function nextEslintConfig() {
    return `import nextPlugin from '@next/eslint-plugin-next';
import { completeConfigBase } from 'eslint-config-complete';

export default [
    ...completeConfigBase,

    { ignores: ['.next/**', 'dist/**', 'node_modules/**', 'next-env.d.ts'] },

    {
        plugins: {
            '@next/next': nextPlugin,
        },
        rules: {
            ...nextPlugin.configs.recommended.rules,
            ...nextPlugin.configs['core-web-vitals'].rules,
            '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
            'import-x/no-unassigned-import': ['error', { allow: ['**/*.css'] }],
        },
    },

    {
        files: ['src/app/**/*.tsx'],
        rules: {
            '@typescript-eslint/explicit-module-boundary-types': 'off',
            'complete/no-mutable-return': 'off',
            'import-x/no-default-export': 'off',
            'n/file-extension-in-import': 'off',
        },
    },
];
`;
}

function nextTsconfig() {
    return `{
    "compilerOptions": {
        "target": "ES2022",
        "lib": ["DOM", "DOM.Iterable", "ES2022"],
        "allowJs": false,
        "skipLibCheck": true,
        "strict": true,
        "noEmit": true,
        "esModuleInterop": true,
        "module": "ESNext",
        "moduleResolution": "Bundler",
        "resolveJsonModule": true,
        "isolatedModules": true,
        "jsx": "react-jsx",
        "incremental": true,
        "noUnusedLocals": true,
        "noUnusedParameters": true,
        "noFallthroughCasesInSwitch": true,
        "plugins": [
            {
                "name": "next"
            }
        ],
        "paths": {
            "@/*": ["./src/*"]
        }
    },
    "include": [
        "next-env.d.ts",
        "src/**/*.ts",
        "src/**/*.tsx",
        ".next/dev/types/**/*.ts",
        ".next/types/**/*.ts"
    ],
    "exclude": ["node_modules"]
}
`;
}

function nextLayout(appName, query) {
    return `import type { JSX, PropsWithChildren } from 'react';
import type { Metadata } from 'next';

${query ? "import { Providers } from './providers';\n\n" : ''}import '../global.css';

export const metadata: Metadata = {
    title: '${appName}',
    description: 'Created with Rail.',
};

export default function RootLayout({
    children,
}: PropsWithChildren): JSX.Element {
    return (
        <html lang='en'>
            <body>${query ? '\n                <Providers>{children}</Providers>\n            ' : '{children}'}</body>
        </html>
    );
}
`;
}
