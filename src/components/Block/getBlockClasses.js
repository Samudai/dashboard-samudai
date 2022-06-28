import cn from 'classnames';

export default function getBlockClasses({
  className,
  extraClass,
  mini,
  isDraggable,
  initial,
}) {
  return cn(initial, extraClass, className, {
    mini,
    draggable: isDraggable,
  });
}
