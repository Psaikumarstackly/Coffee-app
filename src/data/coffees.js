import Caffemocha from '../assets/Caffe mocha.png'
import Flatwhite from '../assets/Flat white.png'
import Cappuccino from '../assets/Cappuccino.png'
import Americano from '../assets/Americano.png'


export const categories = ['All Coffee', 'Machiato', 'Latte', 'Americano'];

export const coffees = [
  {
    id: 'caffe-mocha',
    name: 'Caffe Mocha',
    subtitle: 'Deep Foam',
    price: 4.53,
    rating: 4.8,
    reviews: 230,
    image:
      `${Caffemocha}`,
    detailImage:`${Caffemocha}`,  
    description:
      'A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85ml of fresh milk the foam on top is created by frothing the milk to a fine, velvety texture that holds its shape.',
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    subtitle: 'Espresso',
    price: 3.53,
    rating: 4.8,
    reviews: 189,
    image:
      `${Flatwhite}`,
    detailImage:`${Flatwhite}`,  
    description:
      'A flat white is a coffee drink consisting of espresso with microfoam (steamed milk with small, fine bubbles). It is very similar to a latte, but smaller in volume and therefore has a higher proportion of espresso to milk.',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    subtitle: 'Classic',
    price: 4.0,
    rating: 4.7,
    reviews: 154,
    image:
      `${Cappuccino}`,
    detailImage:`${Cappuccino}`,  
    description:
      'A cappuccino is an approximately 150 ml (5 oz) beverage, with 25 ml of espresso coffee and 85ml of fresh milk the foam on top adds a rich, creamy texture that balances the bitterness of the espresso.',
  },
  {
    id: 'americano',
    name: 'Americano',
    subtitle: 'Bold Roast',
    price: 3.0,
    rating: 4.6,
    reviews: 98,
    image:
      `${Americano}`,
    detailImage:
      `${Americano}`,
    description:
      'Caffe Americano is a type of coffee drink prepared by diluting an espresso shot with hot water, giving it a similar strength to, but different flavor from, traditionally brewed coffee.',
  },
];

export const sizePriceModifier = { S: -0.5, M: 0, L: 0.5 };
