export type ZoneWeather = {
  rain?: boolean;
  snow?: boolean;
  fog?: boolean;
};

export type ZoneAssets = {
  ultra: string;
  far: string;
  mid: string;
  near: string;
  path: string;
};

export type ZoneData = {
  id: 'z1' | 'z2' | 'z3' | 'z4' | 'z5';
  xStart: number;
  xEnd: number;
  assets: ZoneAssets;
  weather: ZoneWeather;
  colorGrade?: string;
};

export const ZONES: ZoneData[] = [
  {
    id: 'z1',
    xStart: -20,
    xEnd: 20,
    assets: {
      ultra: '/src/assets/zones/z1/ultra.png',
      far: '/src/assets/zones/z1/far.png',
      mid: '/src/assets/zones/z1/mid.png',
      near: '/src/assets/zones/z1/near.png',
      path: '/src/assets/zones/z1/path.png',
    },
    weather: {
      fog: true,
    },
    colorGrade: 'cool-dawn',
  },
  {
    id: 'z2',
    xStart: 20,
    xEnd: 60,
    assets: {
      ultra: '/src/assets/zones/z2/ultra.png',
      far: '/src/assets/zones/z2/far.png',
      mid: '/src/assets/zones/z2/mid.png',
      near: '/src/assets/zones/z2/near.png',
      path: '/src/assets/zones/z2/path.png',
    },
    weather: {
      rain: true,
    },
    colorGrade: 'stormy-blue',
  },
  {
    id: 'z3',
    xStart: 60,
    xEnd: 100,
    assets: {
      ultra: '/src/assets/zones/z3/ultra.png',
      far: '/src/assets/zones/z3/far.png',
      mid: '/src/assets/zones/z3/mid.png',
      near: '/src/assets/zones/z3/near.png',
      path: '/src/assets/zones/z3/path.png',
    },
    weather: {
      fog: true,
    },
    colorGrade: 'golden',
  },
  {
    id: 'z4',
    xStart: 100,
    xEnd: 140,
    assets: {
      ultra: '/src/assets/zones/z4/ultra.png',
      far: '/src/assets/zones/z4/far.png',
      mid: '/src/assets/zones/z4/mid.png',
      near: '/src/assets/zones/z4/near.png',
      path: '/src/assets/zones/z4/path.png',
    },
    weather: {
      snow: true,
    },
    colorGrade: 'frost',
  },
  {
    id: 'z5',
    xStart: 140,
    xEnd: 180,
    assets: {
      ultra: '/src/assets/zones/z5/ultra.png',
      far: '/src/assets/zones/z5/far.png',
      mid: '/src/assets/zones/z5/mid.png',
      near: '/src/assets/zones/z5/near.png',
      path: '/src/assets/zones/z5/path.png',
    },
    weather: {
      fog: true,
    },
    colorGrade: 'summit-night',
  },
];
