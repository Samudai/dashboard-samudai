import { DropResult } from 'react-beautiful-dnd';
import { ITask, TaskStatus } from 'utils/types/Project';
import { CARD_POSITION_GAP } from 'root/data/config';

type ColumnType = {
  id: number;
  name: TaskStatus;
  items: ITask[];
};

export class KanbanHelper {
  static insertItem(list: ColumnType[], { source, destination }: DropResult) {
    if (!destination) return null;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return null;
    }

    let item = list.find((col) => col.name === source.droppableId)?.items.splice(source.index, 1)[0];
    let column = list.find((column) => column.name === destination.droppableId);

    if (!item || !column) return null;

    column?.items.splice(destination.index, 0, item as ITask);

    let prevItem = column.items[destination.index - 1];
    let nextItem = column.items[destination.index + 1];

    let status = destination.droppableId as TaskStatus;
    let pos = item.pos;

    if (prevItem && nextItem) {
      pos = (prevItem.pos + nextItem.pos) / 2;
    } else if (prevItem) {
      pos = prevItem.pos + (prevItem.pos / 2);
    } else if (nextItem) {
      pos = nextItem.pos / 2;
    } 

    return { ...item, status, pos };
  }

  static createNewItem() {}

  static getListItems(items: ITask[]) {
    const columns = KanbanHelper.getColumns();

    items
      .slice()
      .sort((i1, i2) => i1.pos - i2.pos)
      .forEach((task) => {
        let column = columns.find((col) => col.name === task.status);
        column?.items.push(task);
      });

    return columns;
  }

  static getColumns(): ColumnType[] {
    return [
      { id: 1, name: TaskStatus.NOT_STARTED, items: [] },
      { id: 2, name: TaskStatus.IN_WORK, items: [] },
      { id: 3, name: TaskStatus.REVIEW, items: [] },
      { id: 4, name: TaskStatus.DONE, items: [] },
    ];
  }
}
