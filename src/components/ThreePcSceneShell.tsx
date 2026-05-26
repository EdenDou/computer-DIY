"use client";

import dynamic from "next/dynamic";

type ThreePcSceneProps = {
  compact?: boolean;
};

const DynamicThreePcScene = dynamic<ThreePcSceneProps>(
  () => import("@/components/ThreePcScene").then((mod) => mod.ThreePcScene),
  { ssr: false }
);

export function ThreePcSceneShell(props: ThreePcSceneProps) {
  return <DynamicThreePcScene {...props} />;
}
