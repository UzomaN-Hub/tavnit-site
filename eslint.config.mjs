import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default [
  ...nextCoreWebVitals,
  ...nextTs,
  { ignores: ['out/**', '.next/**', 'worker/**', 'node_modules/**', '.lighthouseci/**'] },
];
