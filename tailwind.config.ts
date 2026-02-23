import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#f8f4ef',
          100: '#efe4d7',
          500: '#7b4f33',
          700: '#5c3926',
          900: '#2c1b13'
        }
      },
      boxShadow: {
        premium: '0 20px 45px -25px rgba(44, 27, 19, 0.45)'
      }
    }
  },
  plugins: []
};

export default config;
