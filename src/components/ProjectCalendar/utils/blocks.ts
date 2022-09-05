import dayjs, { Dayjs, UnitTypeShort, QUnitType } from 'dayjs';
import { IProject } from 'types/Project';

/* 
  Types
*/
interface BlockOutput {
  project: IProject;
  projectStart: Dayjs;
  projectEnd: Dayjs;
  realCols: number;
  cols: number;
  prevRange: boolean
  nextRange: boolean
}

interface BlockParams {
  type: 'day' | 'week' | 'month';
  minCols: number;
}

type UserBlockParams = {
  [T in keyof BlockParams]?: BlockParams[T];
};

const defaultValues: BlockParams = {
  type: 'day',
  minCols: 2,
};

/* 
  Functions
*/

function getUnits(type: 'day' | 'week' | 'month') {
  return {
    compare: type === 'day' ? 'M' : type === 'week' ? 'quarter' : 'Y',
    diff: type === 'day' ? 'd' : type === 'week' ? 'd' : 'Y',
  } as {
    compare: QUnitType | UnitTypeShort;
    diff: QUnitType | UnitTypeShort;
  }
}

function _extend(def: BlockParams, params?: UserBlockParams) {
  return { ...def, ...(params || {}) } as BlockParams;
}

export function getBlocks(projects: IProject[], month: Dayjs, params?: UserBlockParams) {
  const blocks: BlockOutput[] = [];
  const settings = _extend(defaultValues, params);

  const unit = getUnits(settings.type);

  for (let project of projects) {
    let projectStart = dayjs(project.start_date);
    let projectEnd = dayjs(project.end_date);
    let isBeforeDate = projectEnd.isBefore(month, unit.compare);
    let isAfterDate = projectStart.isAfter(month, unit.compare);
    let prevRange = false;
    let nextRange = false;

    if (isBeforeDate || isAfterDate) {
      continue;
    }

    if (projectStart.isBefore(month, unit.compare)) {
      projectStart = month.startOf(unit.compare);
      prevRange = true;
    }

    if (projectEnd.isAfter(month, unit.compare)) {
      projectEnd = month.endOf(unit.compare);
      nextRange = true;
    }

    let realCols = projectEnd.diff(projectStart, unit.diff);
    let cols = Math.max(realCols, settings.minCols);

    blocks.push({
      projectStart,
      projectEnd,
      project,
      realCols,
      cols,
      nextRange,
      prevRange
    });
  }

  return blocks;
}