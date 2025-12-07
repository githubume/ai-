import { Landmark, FaceRatio, AnalysisReport } from '../types';

/**
 * Key MediaPipe Landmarks:
 * 10: Top of forehead (Trichion) - Approximate
 * 168: Glabella (Between eyebrows)
 * 2: Subnasale (Bottom of nose)
 * 152: Menton (Bottom of chin)
 * 234: Left cheekbone (zygoma)
 * 454: Right cheekbone (zygoma)
 */

const euclideanDistance = (p1: Landmark, p2: Landmark): number => {
  return Math.sqrt(
    Math.pow(p1.x - p2.x, 2) + 
    Math.pow(p1.y - p2.y, 2) + 
    Math.pow(p1.z - p2.z, 2)
  );
};

export const calculateRatios = (landmarks: Landmark[]): FaceRatio => {
  if (!landmarks || landmarks.length < 468) {
    throw new Error("Insufficient landmarks detected");
  }

  // Vertical distances (Three Zones)
  // Note: Y coordinates are inverted in some contexts, but here we deal with magnitude
  const pt10 = landmarks[10];
  const pt168 = landmarks[168];
  const pt2 = landmarks[2];
  const pt152 = landmarks[152];

  // Horizontal distances (Cheekbones)
  const pt234 = landmarks[234];
  const pt454 = landmarks[454];

  // Calculate raw distances
  const upperDist = euclideanDistance(pt10, pt168); // Forehead to Brows
  const middleDist = euclideanDistance(pt168, pt2); // Brows to Nose tip
  const lowerDist = euclideanDistance(pt2, pt152);  // Nose tip to Chin

  const totalHeight = upperDist + middleDist + lowerDist;
  const faceWidth = euclideanDistance(pt234, pt454);

  // Avoid division by zero
  if (totalHeight === 0 || middleDist === 0) return { upper: 0.33, middle: 0.33, lower: 0.33, fwhr: 1.8 };

  return {
    upper: upperDist / totalHeight,
    middle: middleDist / totalHeight,
    lower: lowerDist / totalHeight,
    fwhr: faceWidth / (middleDist + upperDist * 0.5) // Simplified fWHR proxy
  };
};

export const generateReport = (ratios: FaceRatio): AnalysisReport => {
  const { upper, middle, lower, fwhr } = ratios;
  
  // Logic Engine
  let dominantZone = '平衡格局';
  let description = '';
  let advice = '';
  let tags = ['现代职场人'];
  let score = 85;

  // Determine Dominant Zone
  if (upper > 0.36) {
    dominantZone = '上庭饱满';
    description = "阁下天庭（上庭）比例优越，此乃“火星”高照之相。主思维敏捷，早年运势亨通，具有极强的逻辑思维与抽象想象力，多见于学者、设计师或战略规划者。";
    advice = "创意与远见是你的核心资产。与其深陷执行细节，不如专注于顶层设计与宏观规划。";
    tags = ['思维敏捷', '早年得志', '理想主义'];
    score = 92;
  } else if (middle > 0.36) {
    dominantZone = '中庭得势';
    description = "阁下中庭（眉眼至鼻准）挺拔有力，此乃“人位”大成之相。主意志坚定，执行力超群，中年事业运极强，是天生的实干家与管理者。";
    advice = "你是天生的行动派。利用你的驱动力建立体系、带领团队，但切记过刚易折，需注意劳逸结合。";
    tags = ['执行力强', '事业主导', '财富磁场'];
    score = 88;
  } else if (lower > 0.36) {
    dominantZone = '下庭丰厚';
    description = "阁下地阁（下庭）方圆厚重，此乃“地库”充盈之相。主晚运优渥，性格沉稳坚毅，擅长处理复杂的人际关系，属于厚积薄发、统筹大局的类型。";
    advice = "你的优势在于耐力与包容。长期主义的投资与深耕人脉将为你带来不可估量的回报。";
    tags = ['基业长青', '性格沉稳', '大器晚成'];
    score = 90;
  } else {
    description = "阁下三庭比例异常均衡，呈现出少见的“三才合一”之相。这预示着人生运势平稳流畅，无大起大落之虞，兼具感性与理性，能够从容应对各种人生阶段。";
    advice = "凭借此等均衡之相，你可在创意与分析类工作间自由切换。寻求多元化的发展路径能最大化你的潜力。";
    tags = ['运势平稳', '情商卓越', '复合人才'];
    score = 95;
  }

  // fWHR Modifier
  if (fwhr > 2.0) {
    tags.push('领袖气场');
    description += " 此外，你的面部宽高比较高，现代心理学认为这关联着极强的进取心与领袖气质。";
  } else {
    tags.push('亲和力强');
    description += " 此外，你的面部线条柔和，暗示了极高的情商与同理心，善于以柔克刚。";
  }

  return {
    title: `${dominantZone} · 命理分析`,
    description,
    tags,
    score,
    advice,
    dimensions: [
      { subject: '智慧', A: upper * 250, fullMark: 100 },
      { subject: '行动', A: middle * 250, fullMark: 100 },
      { subject: '福德', A: lower * 250, fullMark: 100 },
      { subject: '气场', A: fwhr * 40, fullMark: 100 },
      { subject: '运势', A: (score) * 0.9, fullMark: 100 },
    ],
  };
};