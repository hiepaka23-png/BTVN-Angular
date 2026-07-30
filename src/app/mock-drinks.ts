import { DrinkModel } from './models';

export const MOCK_DRINKS: DrinkModel[] = [
  {
    id: 1,
    name: 'Trà Sữa Thái Xanh',
    description: 'Thơm ngon, đậm vị, uống là nhớ.',
    giaCoBan: 30000,
    toppings: [
      { name: 'Trân châu đen', quantity: 20, unit: 'viên' },
      { name: 'Thạch dẻo', quantity: 10, unit: 'viên' },
      { name: 'Rau câu', quantity: 4, unit: 'cục' },
    ],
  },
  {
    id: 2,
    name: 'Trà Sữa Truyền Thống',
    description: 'Thanh mát, ngọt vị, đậm đà vị tuổi thơ.',
    giaCoBan: 27000,
    toppings: [
      { name: 'Trân châu đen', quantity: 20, unit: 'viên' },
      { name: 'Phô mai', quantity: 5, unit: 'viên' },
      { name: 'Thạch dai dai', quantity: 10, unit: 'viên' },
    ],
  },
   {
    id: 3,
    name: 'Trà Sữa SiCuLa',
    description: 'Ngọt như mía, uống là mê.',
    giaCoBan: 30000,
    toppings: [
      { name: 'Trân châu đen', quantity: 15, unit: 'viên' },
      { name: 'Phô mai', quantity: 5, unit: 'viên' },
      { name: 'Bánh flan sicula', quantity: 2, unit: 'miếng' },
    ],
  },
];