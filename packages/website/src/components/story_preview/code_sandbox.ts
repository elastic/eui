const REACT_HOOKS = new Set([
  'useCallback',
  'useEffect',
  'useMemo',
  'useReducer',
  'useRef',
  'useState',
]);

type SandboxOptions = {
  code: string;
  colorMode: string;
  euiVersion: string;
};

/**
 * Splits a snippet into the statements before the JSX and the JSX itself.
 * Returns `undefined` when the snippet is not shaped like that.
 */
const splitSnippet = (code: string) => {
  if (code.startsWith('<')) return { statements: '', jsx: code };

  const index = code.lastIndexOf('\n\n<');
  if (index === -1) return undefined;

  return { statements: code.slice(0, index), jsx: code.slice(index + 2) };
};

const indent = (code: string, spaces: number) =>
  code
    .split('\n')
    .map((line) => (line ? ' '.repeat(spaces) + line : line))
    .join('\n');

/** The files of a Create React App sandbox that renders the snippet. */
export const getSandboxFiles = ({
  code,
  colorMode,
  euiVersion,
}: SandboxOptions) => {
  const parts = splitSnippet(code);
  if (!parts) return undefined;

  const identifiers = new Set(code.match(/\b(?:Eui|use)[A-Za-z0-9]*\b/g));
  const reactNames = [...identifiers].filter((name) => REACT_HOOKS.has(name));
  const euiNames = [...identifiers].filter(
    (name) => !REACT_HOOKS.has(name) && /^(Eui|use[A-Z])/.test(name)
  );

  const app = `import React${
    reactNames.length ? `, { ${reactNames.join(', ')} }` : ''
  } from 'react';
import { EuiProvider${euiNames
    .map((name) => `, ${name}`)
    .join('')} } from '@elastic/eui';

export default function App() {
${parts.statements ? `${indent(parts.statements, 2)}\n\n` : ''}  return (
    <EuiProvider colorMode="${colorMode.toLowerCase()}">
${indent(parts.jsx, 6)}
    </EuiProvider>
  );
}
`;

  const file = (content: string) => ({ content });

  return {
    'package.json': {
      content: {
        main: 'src/index.tsx',
        scripts: { start: 'react-scripts start', build: 'react-scripts build' },
        dependencies: {
          '@elastic/datemath': '^5.0.2',
          '@elastic/eui': euiVersion,
          '@elastic/eui-theme-borealis': '8.4.0',
          '@emotion/css': '11.x',
          '@emotion/react': '11.x',
          moment: '^2.13.0',
          react: '18.3.1',
          'react-dom': '18.3.1',
          'react-scripts': '5.0.1',
        },
        devDependencies: {
          '@types/react': '18.3.12',
          '@types/react-dom': '18.3.1',
          typescript: '5.6.3',
        },
        browserslist: ['>0.2%', 'not dead'],
      },
    },
    'tsconfig.json': file(
      JSON.stringify(
        {
          compilerOptions: {
            target: 'es2019',
            lib: ['dom', 'esnext'],
            jsx: 'react-jsx',
            module: 'esnext',
            moduleResolution: 'node',
            esModuleInterop: true,
            isolatedModules: true,
            skipLibCheck: true,
            noEmit: true,
          },
          include: ['src'],
        },
        null,
        2
      )
    ),
    'public/index.html': file(
      '<!DOCTYPE html>\n<html lang="en">\n  <head><title>EUI example</title></head>\n  <body><div id="root"></div></body>\n</html>\n'
    ),
    'src/index.tsx': file(
      `import { createRoot } from 'react-dom/client';
import App from './App';

createRoot(document.getElementById('root')!).render(<App />);
`
    ),
    'src/App.tsx': file(app),
  };
};

/** Creates the sandbox with CodeSandbox's define API and returns its URL. */
export const createSandbox = async (
  files: NonNullable<ReturnType<typeof getSandboxFiles>>
) => {
  const response = await fetch(
    'https://codesandbox.io/api/v1/sandboxes/define?json=1',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ files }),
    }
  );
  if (!response.ok) throw new Error(`CodeSandbox returned ${response.status}`);

  const { sandbox_id: id } = await response.json();
  return `https://codesandbox.io/s/${id}`;
};
