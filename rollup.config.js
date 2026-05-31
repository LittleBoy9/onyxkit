import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';

export default [
  {
    input: 'src/index.ts',
    output: [
      {
        dir: 'dist/esm',
        format: 'esm',
        sourcemap: true,
        preserveModules: true,
        preserveModulesRoot: 'src',
      },
      {
        dir: 'dist/cjs',
        format: 'cjs',
        sourcemap: true,
        preserveModules: true,
        preserveModulesRoot: 'src',
      },
    ],
    external: ['react', 'react-dom', 'react/jsx-runtime', 'clsx', 'tailwind-merge'],
    plugins: [
      resolve(),
      typescript({
        tsconfig: './tsconfig.build.json',
      }),
    ],
  },
];
