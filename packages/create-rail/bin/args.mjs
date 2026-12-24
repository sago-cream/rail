import { fail } from './ui.mjs';

export function parseCliArgs(args) {
    const parsedArgs = {
        framework: null,
        lucide: null,
        noInstall: false,
        noRepo: false,
        open: null,
        packageManager: null,
        query: null,
        styling: null,
        targetArg: null,
    };

    for (const arg of args) {
        switch (arg) {
            case '--vite':
                setFrameworkOverride(parsedArgs, 'vite');
                continue;
            case '--next-server':
                setFrameworkOverride(parsedArgs, 'next-server');
                continue;
            case '--next':
                setFrameworkOverride(parsedArgs, 'next');
                continue;
            case '--bun':
                setPackageManagerOverride(parsedArgs, 'bun');
                continue;
            case '--npm':
                setPackageManagerOverride(parsedArgs, 'npm');
                continue;
            case '--pnpm':
                setPackageManagerOverride(parsedArgs, 'pnpm');
                continue;
            case '--yarn':
                setPackageManagerOverride(parsedArgs, 'yarn');
                continue;
            case '--styled':
                setStylingOverride(parsedArgs, 'styled');
                continue;
            case '--minimal':
                setStylingOverride(parsedArgs, 'minimal');
                continue;
            case '--lucide':
                setBooleanOverride(parsedArgs, 'lucide', true);
                continue;
            case '--noLucide':
                setBooleanOverride(parsedArgs, 'lucide', false);
                continue;
            case '--query':
                setBooleanOverride(parsedArgs, 'query', true);
                continue;
            case '--noQuery':
                setBooleanOverride(parsedArgs, 'query', false);
                continue;
            case '--open':
                setBooleanOverride(parsedArgs, 'open', true);
                continue;
            case '--noOpen':
                setBooleanOverride(parsedArgs, 'open', false);
                continue;
            case '--noInstall':
                parsedArgs.noInstall = true;
                continue;
            case '--noRepo':
                parsedArgs.noRepo = true;
                continue;
            default:
                if (arg.startsWith('--')) {
                    fail(`Unsupported option: ${arg}`);
                }

                if (parsedArgs.targetArg) {
                    fail(`Unexpected argument: ${arg}`);
                }

                parsedArgs.targetArg = arg;
        }
    }

    return parsedArgs;
}

function setFrameworkOverride(parsedArgs, framework) {
    if (parsedArgs.framework && parsedArgs.framework !== framework) {
        fail('Pass only one of --vite, --next, or --next-server.');
    }

    parsedArgs.framework = framework;
}

function setPackageManagerOverride(parsedArgs, packageManager) {
    if (
        parsedArgs.packageManager &&
        parsedArgs.packageManager !== packageManager
    ) {
        fail('Pass only one of --bun, --npm, --pnpm, or --yarn.');
    }

    parsedArgs.packageManager = packageManager;
}

function setStylingOverride(parsedArgs, styling) {
    if (parsedArgs.styling && parsedArgs.styling !== styling) {
        fail('Pass only one of --styled or --minimal.');
    }

    parsedArgs.styling = styling;
}

function setBooleanOverride(parsedArgs, name, value) {
    if (parsedArgs[name] !== null && parsedArgs[name] !== value) {
        fail(`Pass only one value for ${name}.`);
    }

    parsedArgs[name] = value;
}
