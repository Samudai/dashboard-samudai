import { MediaObject } from "@/scripts/breakpoint/types";

export type BlockProps = BlockClasses & React.HTMLAttributes<HTMLDivElement> & {
  isDraggableActive?: boolean;
  onClickDrag?: () => void;
  children?: React.ReactNode;
  media?: MediaObject;
}

export interface BlockClasses {
  className?: string | undefined;
  extraClass?: string | undefined;
  mediaClasses?: string | undefined | null;
  initial?: string | undefined;
  mini?: boolean;
  isDraggable?: boolean;
}