import clsx from 'clsx';
import { BlockClasses } from './types';

export default function getBlockClasses({
  className,
  extraClass,
  mini,
  isDraggable,
  mediaClasses,
  initial,
}: BlockClasses) {
  return clsx(initial, extraClass, mediaClasses, className, {
    mini,
    draggable: isDraggable,
  });
}
