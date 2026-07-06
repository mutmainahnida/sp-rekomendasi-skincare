export type TQuestion = {
  code: string
  label: string
  type: "scale4" | "yesno"
}

export type TQuestionPage = {
  title: string
  questions: TQuestion[]
}

export const SCALE4_OPTIONS = [
  { label: "Tidak pernah", value: 0 },
  { label: "Kadang-kadang", value: 0.33 },
  { label: "Sering", value: 0.67 },
  { label: "Selalu", value: 1 },
] as const

export const QUESTION_PAGES: TQuestionPage[] = [
  {
    title: "Kondisi Dasar Kulit",
    questions: [
      { code: "C01", label: "Kulit terasa kurang lembab atau kering", type: "scale4" },
      { code: "C02", label: "Kulit terasa kasar atau bersisik", type: "scale4" },
      { code: "C03", label: "Kulit meninggalkan noda putih ketika tergores", type: "scale4" },
      { code: "C04", label: "Kulit mudah atau sering terkelupas", type: "scale4" },
      { code: "C05", label: "Kulit terlihat tebal dan mengkilap", type: "scale4" },
    ],
  },
  {
    title: "Produksi Minyak & Pori",
    questions: [
      { code: "C06", label: "Kulit terlihat kusam", type: "scale4" },
      { code: "C07", label: "Rentan terhadap komedo dan jerawat", type: "scale4" },
      { code: "C08", label: "Kulit memproduksi minyak berlebih", type: "scale4" },
      { code: "C09", label: "Area T (dahi, hidung, dagu) cenderung berminyak", type: "scale4" },
      { code: "C11", label: "Pori-pori wajah terlihat besar", type: "scale4" },
    ],
  },
  {
    title: "Kelembaban & Kombinasi",
    questions: [
      { code: "C10", label: "Pipi dan area bawah mata terlihat kering", type: "scale4" },
      { code: "C14", label: "Kulit terhidrasi cukup dan lembab", type: "scale4" },
      { code: "C15", label: "Tidak kusam dan tidak berminyak", type: "scale4" },
      { code: "C16", label: "Tidak memiliki penumpukan sel kulit mati", type: "scale4" },
      { code: "C25", label: "Kulit terasa kenyal dan lembut", type: "scale4" },
    ],
  },
  {
    title: "Sensitivitas Kulit",
    questions: [
      { code: "C17", label: "Memiliki kulit yang reaktif", type: "scale4" },
      { code: "C18", label: "Kulit gampang terasa gatal dan perih", type: "scale4" },
      { code: "C19", label: "Sering gatal saat memakai produk atau kosmetik baru", type: "scale4" },
      { code: "C20", label: "Sering muncul ruam merah pada kulit", type: "scale4" },
      { code: "C21", label: "Mudah terbakar matahari (fotosensitivitas tinggi)", type: "scale4" },
    ],
  },
  {
    title: "Karakteristik Tambahan",
    questions: [
      { code: "C12", label: "Memiliki kerutan atau keriput", type: "scale4" },
      { code: "C13", label: "Adanya garis halus di sekitar wajah", type: "scale4" },
      { code: "C22", label: "Kesulitan menyerap produk skincare", type: "scale4" },
      { code: "C23", label: "Pori-pori wajah kecil atau hampir tidak terlihat", type: "scale4" },
      { code: "C24", label: "Kulit terasa kencang atau tertarik", type: "scale4" },
      { code: "C26", label: "Kulit terasa lengket", type: "scale4" },
      { code: "C27", label: "Sensitif terhadap debu atau polusi", type: "scale4" },
    ],
  },
]

export const SYMPTOM_LABELS: Record<string, string> = {
  G1: "Gatal pada kulit",
  G2: "Kulit bersisik atau mengelupas",
  G3: "Luka atau lecet pada kulit",
  G4: "Pola melingkar atau cincin pada kulit",
  G5: "Ruam atau bercak merah",
  G6: "Rasa terbakar atau nyeri pada kulit",
  G7: "Kulit mengalami penebalan",
  G8: "Gatal yang memburuk di malam hari",
  G9: "Kulit sangat kering",
  G10: "Peradangan pada kulit",
  G11: "Bercak putih atau pucat pada kulit",
  G12: "Bercak kecoklatan pada kulit",
  G13: "Tahi lalat yang berubah bentuk atau ukuran",
  G14: "Perubahan warna pada tahi lalat",
  G15: "Tahi lalat berdarah atau bernanah",
  G16: "Benjolan merah berisi nanah",
  G17: "Plak merah tebal bersisik putih",
  G18: "Kemerahan kulit yang meluas",
  G19: "Lepuhan kecil yang pecah dan mengeras",
  G20: "Nyeri atau gatal yang intens",
  G21: "Kerak berwarna kuning atau coklat pada kulit",
  G22: "Benjolan di folikel rambut",
  G23: "Tahi lalat asimetris",
  G24: "Batas tahi lalat tidak teratur",
  G25: "Bercak kehilangan warna kulit",
  G26: "Bercak putih yang menyebar",
}

export const AGE_GROUPS = [
  { value: "remaja", label: "Remaja (< 20 tahun)" },
  { value: "20an", label: "20-an tahun" },
  { value: "30an", label: "30-an tahun" },
  { value: "40an", label: "40-an tahun" },
  { value: "50plus", label: "50+ tahun" },
] as const

export const SKIN_TYPE_INFO: Record<string, { label: string; description: string; tips: string[] }> = {
  Kering: {
    label: "Kulit Kering",
    description:
      "Kulit kering cenderung terasa ketat, kasar, dan mudah bersisik. Jenis kulit ini membutuhkan hidrasi ekstra dan produk pelembap yang kaya.",
    tips: [
      "Gunakan pembersih yang lembut dan tidak berbusa",
      "Aplikasikan pelembap segera setelah mandi",
      "Hindari air panas saat mencuci muka",
      "Gunakan produk yang mengandung hyaluronic acid dan ceramide",
      "Lindungi kulit dari angin dan udara dingin",
    ],
  },
  Berminyak: {
    label: "Kulit Berminyak",
    description:
      "Kulit berminyak memproduksi sebum berlebih, membuat wajah tampak mengkilap dan rentan terhadap komedo serta jerawat.",
    tips: [
      "Cuci muka dua kali sehari dengan pembersih yang menyeimbangkan minyak",
      "Gunakan pelembap ringan berbasis air (oil-free)",
      "Jangan skip pelembap meski kulit berminyak",
      "Gunakan niacinamide untuk mengontrol produksi sebum",
      "Eksfoliasi 2-3 kali seminggu dengan AHA/BHA",
    ],
  },
  Campuran: {
    label: "Kulit Kombinasi",
    description:
      "Kulit kombinasi memiliki area T yang berminyak (dahi, hidung, dagu) namun pipi yang cenderung normal hingga kering.",
    tips: [
      "Gunakan produk ringan yang tidak memperparah area berminyak",
      "Hidrasi lebih pada area pipi yang kering",
      "Pertimbangkan rutinitas berbeda untuk area T dan pipi",
      "Gunakan clay mask hanya pada area T",
      "Pilih pelembap yang seimbang (gel-cream)",
    ],
  },
  Normal: {
    label: "Kulit Normal",
    description:
      "Kulit normal memiliki keseimbangan hidrasi yang baik, pori-pori kecil, dan jarang bermasalah. Ini adalah jenis kulit yang paling mudah dirawat.",
    tips: [
      "Pertahankan rutinitas dasar: cleanse, tone, moisturize",
      "Tetap gunakan SPF setiap hari",
      "Eksfoliasi ringan 1-2 kali seminggu",
      "Coba berbagai bahan aktif dengan aman",
      "Jaga pola makan dan hidrasi tubuh",
    ],
  },
  Sensitif: {
    label: "Kulit Sensitif",
    description:
      "Kulit sensitif mudah bereaksi terhadap produk dan lingkungan, sering mengalami kemerahan, gatal, atau rasa perih.",
    tips: [
      "Pilih produk fragrance-free dan hypoallergenic",
      "Lakukan patch test sebelum mencoba produk baru",
      "Hindari bahan yang keras seperti alkohol dan SLS",
      "Gunakan bahan yang menenangkan: centella asiatica, aloe vera",
      "Perkenalkan produk baru satu per satu",
    ],
  },
}
