// Unified skin-type characteristic KB — merges J1 (G001-G020, decision tree)
// and J2 (CR01-CR17, IF-THEN rules). See pustaka/02-combined-summary.md
// section [1].A for the source cross-mapping this file canonicalizes.
//
// J2's CR01 ("tidak terlalu banyak minyak") and the CR12 dual-mapping
// (kusam+kasar) are not split out in 02-combined-summary's table; this file
// resolves them so all 37 raw source codes (20 G + 17 CR) are accounted
// for across 27 canonical characteristics, matching the plan's target count.

export type CharCode =
  | "C01" | "C02" | "C03" | "C04" | "C05" | "C06" | "C07" | "C08" | "C09"
  | "C10" | "C11" | "C12" | "C13" | "C14" | "C15" | "C16" | "C17" | "C18"
  | "C19" | "C20" | "C21" | "C22" | "C23" | "C24" | "C25" | "C26" | "C27"

export interface Characteristic {
  code: CharCode
  label: string
  /** Source codes this canonical characteristic resolves (for traceability). */
  source: { j1?: string[]; j2?: string[] }
}

export const CHARACTERISTICS: readonly Characteristic[] = [
  { code: "C01", label: "Kulit terasa kurang lembab/kering", source: { j1: ["G001"], j2: ["CR17"] } },
  { code: "C02", label: "Kulit terasa kasar atau bersisik", source: { j1: ["G002"], j2: ["CR12"] } },
  { code: "C03", label: "Meninggalkan noda putih ketika tergores", source: { j1: ["G003"] } },
  { code: "C04", label: "Kulit mudah/sering terkelupas", source: { j1: ["G004"], j2: ["CR10"] } },
  { code: "C05", label: "Kulit terlihat tebal dan mengkilap", source: { j1: ["G005"] } },
  { code: "C06", label: "Kulit terlihat kusam", source: { j1: ["G006"], j2: ["CR12"] } },
  { code: "C07", label: "Rentan terhadap komedo dan jerawat", source: { j1: ["G007"], j2: ["CR05"] } },
  { code: "C08", label: "Memproduksi minyak berlebih", source: { j1: ["G008"], j2: ["CR02"] } },
  { code: "C09", label: "Area T (dahi, hidung, dagu) cenderung mengkilap/berminyak", source: { j1: ["G009"], j2: ["CR08"] } },
  { code: "C10", label: "Pipi dan area bawah mata terlihat kering", source: { j1: ["G010"], j2: ["CR15"] } },
  { code: "C11", label: "Pori-pori wajah terlihat besar", source: { j1: ["G011"], j2: ["CR03"] } },
  { code: "C12", label: "Memiliki kerutan atau keriput", source: { j1: ["G012"] } },
  { code: "C13", label: "Adanya garis halus di sekitar wajah", source: { j1: ["G013"] } },
  { code: "C14", label: "Kulit terhidrasi cukup/lembab", source: { j1: ["G014"], j2: ["CR14"] } },
  { code: "C15", label: "Tidak kusam dan tidak mengkilap/berminyak", source: { j1: ["G015"], j2: ["CR01"] } },
  { code: "C16", label: "Tidak memiliki penumpukan sel kulit mati", source: { j1: ["G016"] } },
  { code: "C17", label: "Memiliki kulit yang reaktif", source: { j1: ["G017"] } },
  { code: "C18", label: "Gampang terasa gatal dan perih", source: { j1: ["G018"] } },
  { code: "C19", label: "Sering gatal saat memakai produk/kosmetik baru", source: { j2: ["CR06"] } },
  { code: "C20", label: "Sering muncul ruam merah", source: { j2: ["CR07"] } },
  { code: "C21", label: "Memiliki fotosensitivitas tinggi (mudah terbakar matahari)", source: { j1: ["G019"] } },
  { code: "C22", label: "Kesulitan menyerap produk skincare", source: { j1: ["G020"] } },
  { code: "C23", label: "Pori-pori wajah kecil/hampir tidak terlihat", source: { j2: ["CR04"] } },
  { code: "C24", label: "Kulit terasa kencang/tertarik", source: { j2: ["CR09"] } },
  { code: "C25", label: "Kulit terasa kenyal dan lembut", source: { j2: ["CR11"] } },
  { code: "C26", label: "Kulit terasa lengket", source: { j2: ["CR13"] } },
  { code: "C27", label: "Sensitif terhadap debu/polusi", source: { j2: ["CR16"] } },
]
