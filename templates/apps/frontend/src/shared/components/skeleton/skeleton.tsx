import { StyledSkeleton } from "@frontend/shared/components/skeleton/skeleton.styles";

interface SkeletonProps { width: string; height: string }

const Skeleton = ({ width, height }: SkeletonProps) => (
  <StyledSkeleton width={width} height={height} />
);

export { Skeleton };
export type { SkeletonProps };
