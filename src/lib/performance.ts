import { calculateTotal } from "@/lib/build";
import { estimatePower } from "@/lib/compatibility";
import type { BuildSelection, PerformancePrediction } from "@/types";

export function predictPerformance(selection: BuildSelection): PerformancePrediction {
  const cpuScore = selection.CPU?.score ?? 45;
  const gpuScore = selection.GPU?.score ?? 40;
  const memoryGb = selection.MEMORY?.specs.capacityGb ?? 16;
  const vramGb = selection.GPU?.specs.vramGb ?? 8;
  const ssdBoost = selection.SSD ? 5 : 0;
  const price = Math.max(calculateTotal(selection), 1);
  const powerWatt = estimatePower(selection);

  const gamingScore = Math.min(100, Math.round(gpuScore * 0.72 + cpuScore * 0.25 + ssdBoost));
  const creatorScore = Math.min(100, Math.round(cpuScore * 0.46 + gpuScore * 0.36 + Math.min(memoryGb, 64) * 0.28));
  const aiScore = Math.min(100, Math.round(gpuScore * 0.58 + vramGb * 2.4 + cpuScore * 0.12));
  const fps1440p = Math.max(45, Math.round(gpuScore * 1.55 + cpuScore * 0.32));
  const fps4k = Math.max(28, Math.round(gpuScore * 0.92 + cpuScore * 0.12));
  const valueScore = Math.min(100, Math.round((gamingScore * 9000) / price + 42));

  return {
    fps1440p,
    fps4k,
    aiScore,
    creatorScore,
    gamingScore,
    powerWatt,
    temperature: Math.min(92, Math.round(48 + powerWatt / 18 - (selection.COOLER?.score ?? 70) / 12)),
    noiseDb: Math.min(48, Math.round(28 + powerWatt / 85)),
    valueScore
  };
}
