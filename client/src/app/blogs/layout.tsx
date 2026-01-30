import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blogs | Herbs Magic - Ayurvedic Health Tips & Remedies',
  description:
    'Explore health tips, Ayurvedic lifestyle, remedies, and recipes like granny’s nuskhe, along with the health benefits of natural ingredients like turmeric, ginger, jaggery, amla, and more. Stay healthy with our expert tips.',
  keywords: [
    'Health benefits',
    'Ayurveda',
    'Lifestyle',
    'Hinduism',
    'Tips',
    'Health tips',
    "Granny's recipes",
    'Dadi ke nuskhe',
    'Ayurvedic lifestyle',
    'Tips and tricks',
    'Gym',
    'Workout',
    'Jaggery health benefits',
    'Beetroot health benefits',
    'Sanatan dharma',
    'Hinduism',
    'Facts',
    'Dates benefits',
    'Energy booster dates',
    'Lemon water benefits',
    'Summer special',
    'Summer vibes',
    'Turmeric health',
    'Carrot eye health',
    'Vitamins and minerals',
    'Nutrient rich food',
    'Healthy Recipe',
    'Diet',
    "Nani's recipe",
    'Vitamin A carrot',
    'Vitamin C',
    'Amla health benefits',
    'Ghee benefits',
    'Cow ghee',
    'Original cow ghee',
    'Summer special cucumber',
    'Tulsi health benefits',
    'Basil',
    'Babool health',
    'Pomegranate benefits',
    'Sugarcane juice benefits',
    'Banana health benefits',
    'Ginger remedies',
    'Jamun shots'
  ].join(', '),

  //  Fixed canonical with trailing slash
  alternates: {
    canonical: 'https://theherbsmagic.com/blogs/',
  },
};

const BlogsLayout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export default BlogsLayout;
