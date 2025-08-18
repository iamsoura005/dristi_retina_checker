import { ColorPlate } from '../types/colorTest';

export const ishiharaPlates: ColorPlate[] = [
  {
    id: 1,
    name: 'Control Plate',
    description: 'Everyone should see the number 12',
    correctAnswers: {
      normal: ['12'],
      protan: ['12'],
      deutan: ['12'],
      tritan: ['12']
    },
    colors: {
      background: ['#D4A574', '#E6B887', '#C99A67', '#F0C999', '#B8956A'],
      number: ['#5C8A3A', '#6B9B47', '#7BA654', '#4A7A2E', '#3D6B2A']
    },
    numberPattern: [
      [0,1,1,1,0,0,1,1,1,0],
      [1,0,0,1,0,1,0,0,0,1],
      [0,0,0,1,0,1,0,0,0,1],
      [0,0,0,1,0,1,0,0,0,1],
      [0,0,0,1,0,1,0,0,0,1],
      [0,0,0,1,0,1,0,0,0,1],
      [1,1,1,1,0,0,1,1,1,0]
    ],
    difficulty: 'easy',
    medicalNote: 'Control plate - validates normal screen viewing and lighting conditions'
  },
  {
    id: 2,
    name: 'Red-Green Test 1',
    description: 'Normal sees "8", Color blind sees "3"',
    correctAnswers: {
      normal: ['8'],
      protan: ['3', ''],
      deutan: ['8'],
      tritan: ['8']
    },
    colors: {
      background: ['#E8B896', '#D4A574', '#F0C999', '#C99A67', '#E6B887'],
      number: ['#B22222', '#DC143C', '#8B0000', '#A0522D', '#CD5C5C']
    },
    numberPattern: [
      [1,1,1,1,1,1],
      [1,0,0,0,0,1],
      [1,0,0,0,0,1],
      [1,1,1,1,1,0],
      [1,0,0,0,0,1],
      [1,0,0,0,0,1],
      [1,1,1,1,1,1]
    ],
    difficulty: 'medium',
    medicalNote: 'Tests for protanomaly (red weakness) - protans may see 3 instead of 8'
  },
  {
    id: 3,
    name: 'Red-Green Test 2',
    description: 'Normal sees "29", Color blind sees "70"',
    correctAnswers: {
      normal: ['29'],
      protan: ['29'],
      deutan: ['70', ''],
      tritan: ['29']
    },
    colors: {
      background: ['#90EE90', '#98FB98', '#8FBC8F', '#7CFC00', '#ADFF2F'],
      number: ['#FF6347', '#FF4500', '#DC143C', '#B22222', '#CD5C5C']
    },
    numberPattern: [
      [1,1,1,0,1,1,1,1,1],
      [0,0,1,0,1,0,0,0,1],
      [0,0,1,0,1,0,0,0,1],
      [1,1,1,0,1,1,1,1,1],
      [0,0,1,0,0,0,0,0,1],
      [0,0,1,0,0,0,0,0,1],
      [1,1,1,0,1,1,1,1,1]
    ],
    difficulty: 'medium',
    medicalNote: 'Tests for deuteranomaly (green weakness) - deutans may see 70 instead of 29'
  },
  {
    id: 4,
    name: 'Protan Specific Test',
    description: 'Normal sees "5", Protanopia sees nothing',
    correctAnswers: {
      normal: ['5'],
      protan: ['', '2'],
      deutan: ['5'],
      tritan: ['5']
    },
    colors: {
      background: ['#FFB6C1', '#FFC0CB', '#FFCCCB', '#FF69B4', '#DDA0DD'],
      number: ['#228B22', '#32CD32', '#00FF32', '#7FFF00', '#90EE90']
    },
    numberPattern: [
      [1,1,1,1,1,1],
      [1,0,0,0,0,0],
      [1,0,0,0,0,0],
      [1,1,1,1,1,0],
      [0,0,0,0,0,1],
      [0,0,0,0,0,1],
      [1,1,1,1,1,0]
    ],
    difficulty: 'hard',
    medicalNote: 'Specific test for protanopia - protans cannot distinguish red from green'
  },
  {
    id: 5,
    name: 'Deutan Specific Test',
    description: 'Normal sees "3", Deuteranopia sees nothing',
    correctAnswers: {
      normal: ['3'],
      protan: ['3'],
      deutan: ['', '5'],
      tritan: ['3']
    },
    colors: {
      background: ['#FF1493', '#FF69B4', '#FFB6C1', '#FFC0CB', '#DDA0DD'],
      number: ['#00CED1', '#00FFFF', '#87CEEB', '#87CEFA', '#4682B4']
    },
    numberPattern: [
      [1,1,1,1,1,1],
      [0,0,0,0,0,1],
      [0,0,0,0,0,1],
      [0,1,1,1,1,1],
      [0,0,0,0,0,1],
      [0,0,0,0,0,1],
      [1,1,1,1,1,1]
    ],
    difficulty: 'hard',
    medicalNote: 'Specific test for deuteranopia - deutans cannot distinguish green from red'
  },
  {
    id: 6,
    name: 'Severity Assessment',
    description: 'Normal sees "15", Mild deficiency sees "17"',
    correctAnswers: {
      normal: ['15'],
      protan: ['17', ''],
      deutan: ['17', ''],
      tritan: ['15']
    },
    colors: {
      background: ['#DDA0DD', '#DA70D6', '#BA55D3', '#9370DB', '#8A2BE2'],
      number: ['#228B22', '#32CD32', '#00FF32', '#7FFF00', '#90EE90']
    },
    numberPattern: [
      [1,0,0,1,1,1,1,1,1],
      [1,0,0,0,0,1,0,0,0],
      [1,0,0,0,0,1,0,0,0],
      [1,0,0,1,1,1,1,1,0],
      [1,0,0,0,0,1,0,0,0],
      [1,0,0,0,0,1,0,0,0],
      [1,0,0,1,1,1,1,1,1]
    ],
    difficulty: 'hard',
    medicalNote: 'Assesses severity of red-green deficiency - mild cases may see 17'
  },
  {
    id: 7,
    name: 'Tritan Test',
    description: 'Normal sees "74", Tritanopia sees "21"',
    correctAnswers: {
      normal: ['74'],
      protan: ['74'],
      deutan: ['74'],
      tritan: ['21', '71']
    },
    colors: {
      background: ['#FFD700', '#FFFF00', '#FFFFE0', '#FFFACD', '#F0E68C'],
      number: ['#0000FF', '#4169E1', '#6495ED', '#87CEEB', '#1E90FF']
    },
    numberPattern: [
      [1,1,1,1,0,1,0,0,1,1],
      [0,0,0,1,0,1,0,1,0,0],
      [0,0,0,1,0,1,1,0,0,0],
      [0,0,0,1,0,1,0,1,0,0],
      [0,0,0,1,0,1,0,0,1,0],
      [0,0,0,1,0,1,0,0,0,1],
      [0,0,0,1,0,1,0,0,0,1]
    ],
    difficulty: 'hard',
    medicalNote: 'Tests for tritanopia (blue-yellow deficiency) - very rare condition'
  },
  {
    id: 8,
    name: 'Combined Assessment',
    description: 'Normal sees "42", Deficiencies see various numbers',
    correctAnswers: {
      normal: ['42'],
      protan: ['2', ''],
      deutan: ['4', ''],
      tritan: ['42']
    },
    colors: {
      background: ['#F0E68C', '#BDB76B', '#DAA520', '#B8860B', '#CD853F'],
      number: ['#8B0000', '#DC143C', '#FF0000', '#FF6347', '#B22222']
    },
    numberPattern: [
      [1,1,1,1,0,1,1,1,1],
      [0,0,0,1,0,0,0,0,1],
      [0,0,0,1,0,0,0,0,1],
      [1,1,1,1,0,1,1,1,1],
      [1,0,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,0,1],
      [1,1,1,1,0,1,1,1,1]
    ],
    difficulty: 'hard',
    medicalNote: 'Final assessment combining multiple color vision challenges'
  }
];

export const getPlateById = (id: number): ColorPlate | undefined => {
  return ishiharaPlates.find(plate => plate.id === id);
};

export const getPlatesByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): ColorPlate[] => {
  return ishiharaPlates.filter(plate => plate.difficulty === difficulty);
};

export const getQuickTestPlates = (): ColorPlate[] => {
  return ishiharaPlates.filter(plate =>
    [1, 2, 3, 4].includes(plate.id)
  );
};

export const getStandardTestPlates = (): ColorPlate[] => {
  return ishiharaPlates;
};

export const getTotalPlates = (): number => {
  return ishiharaPlates.length;
};
