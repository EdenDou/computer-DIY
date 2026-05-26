import type { Part, PartCategory } from "@/types";

const offers = (base: number) => [
  { merchant: "京东" as const, price: base, url: "https://www.jd.com", couponNote: "自营/次日达", inStock: true },
  { merchant: "天猫" as const, price: Math.round(base * 0.985), url: "https://www.tmall.com", couponNote: "店铺券后", inStock: true },
  { merchant: "拼多多" as const, price: Math.round(base * 0.955), url: "https://www.pinduoduo.com", couponNote: "百亿补贴参考", inStock: true }
];

export const parts: Part[] = [
  {
    id: "cpu-7500f",
    category: "CPU",
    brand: "AMD",
    name: "Ryzen 5 7500F",
    shortName: "R5 7500F",
    price: 929,
    score: 82,
    popularity: 96,
    imageHint: "AM5 gaming CPU",
    specs: { socket: "AM5", cores: 6, wattage: 88, memoryType: "DDR5", tags: ["budget", "gaming"] },
    offers: offers(929)
  },
  {
    id: "cpu-7800x3d",
    category: "CPU",
    brand: "AMD",
    name: "Ryzen 7 7800X3D",
    shortName: "R7 7800X3D",
    price: 2399,
    score: 96,
    popularity: 99,
    imageHint: "3D V-Cache gaming CPU",
    specs: { socket: "AM5", cores: 8, wattage: 120, memoryType: "DDR5", tags: ["high-end", "gaming"] },
    offers: offers(2399)
  },
  {
    id: "cpu-14700kf",
    category: "CPU",
    brand: "Intel",
    name: "Core i7-14700KF",
    shortName: "i7-14700KF",
    price: 2699,
    score: 94,
    popularity: 90,
    imageHint: "Intel creator CPU",
    specs: { socket: "LGA1700", cores: 20, wattage: 253, memoryType: "DDR5", tags: ["creator", "gaming"] },
    offers: offers(2699)
  },
  {
    id: "gpu-4060ti",
    category: "GPU",
    brand: "NVIDIA",
    name: "GeForce RTX 4060 Ti 16GB",
    shortName: "RTX 4060 Ti",
    price: 3199,
    score: 76,
    popularity: 88,
    imageHint: "dual fan GPU",
    specs: { wattage: 165, recommendedPsu: 550, lengthMm: 245, pcie: "4.0", vramGb: 16, tags: ["budget", "ai"] },
    offers: offers(3199)
  },
  {
    id: "gpu-4070s",
    category: "GPU",
    brand: "NVIDIA",
    name: "GeForce RTX 4070 SUPER",
    shortName: "RTX 4070S",
    price: 4899,
    score: 90,
    popularity: 97,
    imageHint: "triple fan GPU",
    specs: { wattage: 220, recommendedPsu: 650, lengthMm: 300, pcie: "4.0", vramGb: 12, tags: ["gaming", "1440p"] },
    offers: offers(4899)
  },
  {
    id: "gpu-4080s",
    category: "GPU",
    brand: "NVIDIA",
    name: "GeForce RTX 4080 SUPER",
    shortName: "RTX 4080S",
    price: 8299,
    score: 97,
    popularity: 91,
    imageHint: "flagship GPU",
    specs: { wattage: 320, recommendedPsu: 850, lengthMm: 336, pcie: "4.0", vramGb: 16, tags: ["4k", "ai", "high-end"] },
    offers: offers(8299)
  },
  {
    id: "mb-b650m",
    category: "MOTHERBOARD",
    brand: "华硕",
    name: "TUF GAMING B650M-PLUS WIFI",
    shortName: "B650M TUF",
    price: 1299,
    score: 86,
    popularity: 94,
    imageHint: "AM5 motherboard",
    specs: { socket: "AM5", chipset: "B650", memoryType: "DDR5", formFactor: "M-ATX", pcie: "4.0", tags: ["wifi"] },
    offers: offers(1299)
  },
  {
    id: "mb-z790",
    category: "MOTHERBOARD",
    brand: "微星",
    name: "MAG Z790 TOMAHAWK MAX WIFI",
    shortName: "Z790 TOMAHAWK",
    price: 1999,
    score: 91,
    popularity: 88,
    imageHint: "Intel motherboard",
    specs: { socket: "LGA1700", chipset: "Z790", memoryType: "DDR5", formFactor: "ATX", pcie: "5.0", tags: ["creator"] },
    offers: offers(1999)
  },
  {
    id: "mem-ddr5-32",
    category: "MEMORY",
    brand: "金士顿",
    name: "FURY Beast DDR5 6000 32GB",
    shortName: "DDR5 32GB",
    price: 749,
    score: 88,
    popularity: 95,
    imageHint: "DDR5 RGB memory",
    specs: { memoryType: "DDR5", capacityGb: 32, wattage: 8, tags: ["rgb"] },
    offers: offers(749)
  },
  {
    id: "mem-ddr4-32",
    category: "MEMORY",
    brand: "光威",
    name: "天策 DDR4 3600 32GB",
    shortName: "DDR4 32GB",
    price: 459,
    score: 75,
    popularity: 82,
    imageHint: "DDR4 memory",
    specs: { memoryType: "DDR4", capacityGb: 32, wattage: 7, tags: ["budget"] },
    offers: offers(459)
  },
  {
    id: "ssd-2tb",
    category: "SSD",
    brand: "致态",
    name: "TiPlus7100 2TB PCIe 4.0",
    shortName: "2TB PCIe 4.0",
    price: 799,
    score: 89,
    popularity: 93,
    imageHint: "NVMe SSD",
    specs: { capacityGb: 2048, wattage: 6, pcie: "4.0", tags: ["value"] },
    offers: offers(799)
  },
  {
    id: "psu-650",
    category: "PSU",
    brand: "长城",
    name: "猎金 G6 650W 金牌",
    shortName: "650W Gold",
    price: 459,
    score: 80,
    popularity: 86,
    imageHint: "650W power supply",
    specs: { wattage: 650, efficiency: "80+ Gold", tags: ["budget"] },
    offers: offers(459)
  },
  {
    id: "psu-850",
    category: "PSU",
    brand: "海韵",
    name: "FOCUS GX850 ATX 3.0",
    shortName: "850W Gold",
    price: 899,
    score: 94,
    popularity: 90,
    imageHint: "850W ATX3 PSU",
    specs: { wattage: 850, efficiency: "80+ Gold", tags: ["atx3"] },
    offers: offers(899)
  },
  {
    id: "cooler-pa120",
    category: "COOLER",
    brand: "利民",
    name: "Peerless Assassin 120 SE",
    shortName: "PA120 SE",
    price: 159,
    score: 86,
    popularity: 98,
    imageHint: "air cooler",
    specs: { coolerHeightMm: 155, wattage: 5, tags: ["value"] },
    offers: offers(159)
  },
  {
    id: "cooler-aio360",
    category: "COOLER",
    brand: "瓦尔基里",
    name: "V360 ARGB 一体式水冷",
    shortName: "360 ARGB",
    price: 599,
    score: 89,
    popularity: 84,
    imageHint: "360mm liquid cooler",
    specs: { coolerHeightMm: 60, wattage: 12, tags: ["rgb", "white"] },
    offers: offers(599)
  },
  {
    id: "case-seaview",
    category: "CASE",
    brand: "先马",
    name: "趣造 海景房 ATX 白色",
    shortName: "白色海景房",
    price: 399,
    score: 82,
    popularity: 96,
    imageHint: "white panoramic case",
    specs: { formFactor: "ATX", maxGpuLengthMm: 340, maxCoolerHeightMm: 165, color: "white", tags: ["white", "rgb", "panoramic"] },
    offers: offers(399)
  },
  {
    id: "case-compact",
    category: "CASE",
    brand: "乔思伯",
    name: "D31 MESH 副屏版",
    shortName: "D31 MESH",
    price: 499,
    score: 87,
    popularity: 83,
    imageHint: "compact airflow case",
    specs: { formFactor: "M-ATX", maxGpuLengthMm: 330, maxCoolerHeightMm: 168, color: "black", tags: ["compact"] },
    offers: offers(499)
  },
  {
    id: "fan-argb",
    category: "FAN",
    brand: "联力",
    name: "UNI FAN SL-INF 120 三联包",
    shortName: "ARGB 风扇",
    price: 599,
    score: 90,
    popularity: 87,
    imageHint: "ARGB fans",
    specs: { wattage: 10, tags: ["rgb"] },
    offers: offers(599)
  },
  {
    id: "monitor-2k",
    category: "MONITOR",
    brand: "AOC",
    name: "Q27G3XMN 27英寸 2K 180Hz",
    shortName: "2K 180Hz",
    price: 1499,
    score: 88,
    popularity: 92,
    imageHint: "2K gaming monitor",
    specs: { resolution: "2560x1440", refreshRate: 180, tags: ["gaming"] },
    offers: offers(1499)
  }
];

export const categoryLabels: Record<PartCategory, string> = {
  CPU: "处理器",
  GPU: "显卡",
  MOTHERBOARD: "主板",
  MEMORY: "内存",
  SSD: "固态硬盘",
  PSU: "电源",
  COOLER: "散热器",
  FAN: "机箱风扇",
  CASE: "机箱",
  MONITOR: "显示器"
};

export const requiredCategories: PartCategory[] = ["CPU", "GPU", "MOTHERBOARD", "MEMORY", "SSD", "PSU", "COOLER", "CASE"];

export function partsByCategory(category: PartCategory) {
  return parts.filter((part) => part.category === category).sort((a, b) => b.popularity - a.popularity);
}
