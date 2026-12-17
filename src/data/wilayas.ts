export interface Wilaya {
  code: string;
  nameAr: string;
  homeFee: number;
  stopDeskFee: number;
}

export const ALGERIA_WILAYAS: Wilaya[] = [
  { code: '01', nameAr: 'أدرار', homeFee: 1100, stopDeskFee: 700 },
  { code: '02', nameAr: 'الشلف', homeFee: 650, stopDeskFee: 450 },
  { code: '03', nameAr: 'الأغواط', homeFee: 850, stopDeskFee: 550 },
  { code: '04', nameAr: 'أم البواقي', homeFee: 700, stopDeskFee: 450 },
  { code: '05', nameAr: 'باتنة', homeFee: 700, stopDeskFee: 450 },
  { code: '06', nameAr: 'بجاية', homeFee: 650, stopDeskFee: 450 },
  { code: '07', nameAr: 'بسكرة', homeFee: 800, stopDeskFee: 500 },
  { code: '08', nameAr: 'بشار', homeFee: 1000, stopDeskFee: 650 },
  { code: '09', nameAr: 'البليدة', homeFee: 500, stopDeskFee: 350 },
  { code: '10', nameAr: 'البويرة', homeFee: 600, stopDeskFee: 400 },
  { code: '11', nameAr: 'تمنراست', homeFee: 1300, stopDeskFee: 850 },
  { code: '12', nameAr: 'تبسة', homeFee: 750, stopDeskFee: 500 },
  { code: '13', nameAr: 'تلمسان', homeFee: 750, stopDeskFee: 500 },
  { code: '14', nameAr: 'تيارت', homeFee: 700, stopDeskFee: 450 },
  { code: '15', nameAr: 'تيزي وزو', homeFee: 600, stopDeskFee: 400 },
  { code: '16', nameAr: 'الجزائر', homeFee: 400, stopDeskFee: 250 },
  { code: '17', nameAr: 'الجلفة', homeFee: 800, stopDeskFee: 500 },
  { code: '18', nameAr: 'جيجل', homeFee: 650, stopDeskFee: 450 },
  { code: '19', nameAr: 'سطيف', homeFee: 650, stopDeskFee: 450 },
  { code: '20', nameAr: 'سعيدة', homeFee: 750, stopDeskFee: 500 },
  { code: '21', nameAr: 'سكيكدة', homeFee: 700, stopDeskFee: 450 },
  { code: '22', nameAr: 'سيدي بلعباس', homeFee: 750, stopDeskFee: 500 },
  { code: '23', nameAr: 'عنابة', homeFee: 700, stopDeskFee: 450 },
  { code: '24', nameAr: 'قالمة', homeFee: 700, stopDeskFee: 450 },
  { code: '25', nameAr: 'قسنطينة', homeFee: 650, stopDeskFee: 450 },
  { code: '26', nameAr: 'المدية', homeFee: 600, stopDeskFee: 400 },
  { code: '27', nameAr: 'مستغانم', homeFee: 700, stopDeskFee: 450 },
  { code: '28', nameAr: 'المسيلة', homeFee: 700, stopDeskFee: 450 },
  { code: '29', nameAr: 'معسكر', homeFee: 750, stopDeskFee: 500 },
  { code: '30', nameAr: 'ورقلة', homeFee: 900, stopDeskFee: 600 },
  { code: '31', nameAr: 'وهران', homeFee: 650, stopDeskFee: 450 },
  { code: '32', nameAr: 'البيض', homeFee: 900, stopDeskFee: 600 },
  { code: '33', nameAr: 'إليزي', homeFee: 1400, stopDeskFee: 900 },
  { code: '34', nameAr: 'برج بوعريريج', homeFee: 650, stopDeskFee: 450 },
  { code: '35', nameAr: 'بومرداس', homeFee: 500, stopDeskFee: 350 },
  { code: '36', nameAr: 'الطارف', homeFee: 750, stopDeskFee: 500 },
  { code: '37', nameAr: 'تندوف', homeFee: 1400, stopDeskFee: 900 },
  { code: '38', nameAr: 'تيسمسيلت', homeFee: 750, stopDeskFee: 500 },
  { code: '39', nameAr: 'الوادي', homeFee: 850, stopDeskFee: 550 },
  { code: '40', nameAr: 'خنشلة', homeFee: 750, stopDeskFee: 500 },
  { code: '41', nameAr: 'سوق أهراس', homeFee: 750, stopDeskFee: 500 },
  { code: '42', nameAr: 'تيبازة', homeFee: 500, stopDeskFee: 350 },
  { code: '43', nameAr: 'ميلة', homeFee: 700, stopDeskFee: 450 },
  { code: '44', nameAr: 'عين الدفلى', homeFee: 600, stopDeskFee: 400 },
  { code: '45', nameAr: 'النعامة', homeFee: 950, stopDeskFee: 600 },
  { code: '46', nameAr: 'عين تموشنت', homeFee: 750, stopDeskFee: 500 },
  { code: '47', nameAr: 'غرداية', homeFee: 900, stopDeskFee: 600 },
  { code: '48', nameAr: 'غليزان', homeFee: 700, stopDeskFee: 450 },
  { code: '49', nameAr: 'تيميمون', homeFee: 1200, stopDeskFee: 750 },
  { code: '50', nameAr: 'برج باجي مختار', homeFee: 1400, stopDeskFee: 900 },
  { code: '51', nameAr: 'أولاد جلال', homeFee: 850, stopDeskFee: 550 },
  { code: '52', nameAr: 'بني عباس', homeFee: 1100, stopDeskFee: 700 },
  { code: '53', nameAr: 'عين صالح', homeFee: 1300, stopDeskFee: 850 },
  { code: '54', nameAr: 'عين قزام', homeFee: 1400, stopDeskFee: 900 },
  { code: '55', nameAr: 'تقرت', homeFee: 900, stopDeskFee: 600 },
  { code: '56', nameAr: 'جانت', homeFee: 1400, stopDeskFee: 900 },
  { code: '57', nameAr: 'المغير', homeFee: 850, stopDeskFee: 550 },
  { code: '58', nameAr: 'المنيعة', homeFee: 1000, stopDeskFee: 650 },
];

export function getDeliveryFee(wilayaCode: string, deliveryType: 'home' | 'stopdesk'): number {
  const found = ALGERIA_WILAYAS.find((w) => w.code === wilayaCode);
  if (!found) return deliveryType === 'home' ? 650 : 450;
  return deliveryType === 'home' ? found.homeFee : found.stopDeskFee;
}
