import cn from 'classnames';

export default function getBlockClasses({
  className,
  extraClass,
  mini,
  isDraggable,
  mediaClasses,
  initial,
}) {
  return cn(initial, extraClass, mediaClasses, className, {
    mini,
    draggable: isDraggable,
  });
}
