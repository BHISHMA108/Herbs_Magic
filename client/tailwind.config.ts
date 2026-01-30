import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
        slideAbove:'slideAbove 0.5s ease-in-out 0s'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        slideAbove: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0%)' },
        }
      },
    },
    colors:{
      'primary': '#24423A',
      'bg-light':'#F9FFF0',
      'bg-dark': '#EAEEAF',
      'white': '#fff',
      'black': '#000',
      'gray': colors.gray
    },
    fontFamily:{
      'worksans' : ['work']
    }
  },
  plugins: [],
}
export default config
