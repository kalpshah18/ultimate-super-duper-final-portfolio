import type { ArtName } from "@/data/projects";
import { BookArt } from "./BookArt";
import { CarbonArt } from "./CarbonArt";
import { ChipArt } from "./ChipArt";
import { DealerArt } from "./DealerArt";
import { FloodArt } from "./FloodArt";
import { GpuArt } from "./GpuArt";
import { LeaseArt } from "./LeaseArt";
import { MarsArt } from "./MarsArt";
import { PinArt } from "./PinArt";

const arts: Record<ArtName, () => React.ReactNode> = {
  dealer: DealerArt,
  flood: FloodArt,
  book: BookArt,
  gpu: GpuArt,
  mars: MarsArt,
  chip: ChipArt,
  lease: LeaseArt,
  pin: PinArt,
  carbon: CarbonArt,
};

export function Art({ name }: { name: ArtName }) {
  const Drawing = arts[name];
  return <Drawing />;
}
