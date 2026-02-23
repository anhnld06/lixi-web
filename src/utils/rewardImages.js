// Import images for money rewards
import img1k from '../assets/money/1k.jpeg';
import img2k from '../assets/money/2k.jpg';
import img5k from '../assets/money/5k.jpg';
import img10k from '../assets/money/10k.jpg';
import img20k from '../assets/money/20k.jpg';
import img50k from '../assets/money/50k.jpg';
import img100k from '../assets/money/100k.jpg';
import img200k from '../assets/money/200k.jpg';
import img500k from '../assets/money/500k.jpg';

// Import images for joke rewards
import imgOm from '../assets/money/1-cai-om.jpg';
import imgMaTau from '../assets/money/ma-tau.webp';
import imgCo4La from '../assets/money/co-4-la.jpeg';
import imgNuCuoi from '../assets/money/nu-cuoi.jpg';
import imgLion from '../assets/money/lion.jpg';

// Map ALL rewards to images (money + jokes)
const REWARD_IMAGES = {
  // Money
  1000: img1k,
  2000: img2k,
  5000: img5k,
  10000: img10k,
  20000: img20k,
  50000: img50k,
  100000: img100k,
  200000: img200k,
  500000: img500k,
  // Jokes — each has its own image
  'Có cái nịt 😂': imgCo4La,
  'Mã tấu thành danh 🐴': imgMaTau,
  '1 con sư tử 🦁': imgLion,
  '1 nụ cười 😊': imgNuCuoi,
  '1 cái ôm ấm áp 🤗': imgOm,
};

export default REWARD_IMAGES;

