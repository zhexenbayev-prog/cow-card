import type { Cow } from '../types';

export const cow: Cow = {
  name: 'Boženka',
  nickname: 'Božka',
  breed: 'Český strakatý skot',
  age: 4,
  weight: '650 kg',
  milkPerDay: '28 L',
  location: 'Farma «Pod Prahou»',
  bio: 'Klidná a přátelská kráva. Ráda se pase na ranní rose a poslouchá klasickou hudbu. Dává mléko nejvyšší kvality od roku 2022.',
  personality: ['Klidná', 'Přátelská', 'Zvědavá'],
  photos: [
    { src: '/images/cow-1.jpg', alt: 'Boženka na pastvině' },
    { src: '/images/cow-2.jpg', alt: 'Boženka portrét' },
    { src: '/images/cow-3.jpg', alt: 'Boženka s telaty' },
  ],
  contact: {
    farm: 'Farma «Pod Prahou»',
    phone: '+420 123 456 789',
    email: 'hello@podprahou.cz',
    address: 'Praha-západ, Česká republika',
  },
};
