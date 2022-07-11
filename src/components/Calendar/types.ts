import { Moment, MomentInput } from 'moment';

export interface ElementLabelFnProps {
  date: MomentInput;
  formattedDate: string;
}
export interface ElementButtonFnProps {
  clickFn: () => void;
}
export interface EkementTitleFnProps {}
export interface ElementCellFnProps {}

type ElementLabelFnType = (props: ElementLabelFnProps) => JSX.Element;
type ElementButtonFnType = (props: ElementButtonFnProps) => JSX.Element;
type ElementTitleFnType = (props: EkementTitleFnProps) => JSX.Element;
type ElementCellFnType = (props: ElementCellFnProps) => JSX.Element;

export interface CalendarProps {
  className?: string;
  value?: MomentInput;
  monthValue?: MomentInput;
  onlyMonth?: boolean;
  elementLabel?: ElementLabelFnType;
  elementPrevBtn?: ElementButtonFnType;
  elementNextBtn?: ElementButtonFnType;
  elementTitle?: ElementTitleFnType;
  elementCell?: ElementCellFnType;
  onChange?: (date: MomentInput) => void;
  onChangeMonth?: (date: MomentInput) => void;
}
export interface CalendarRenderHeaderProps {
  month: Moment;
  elementLabel?: ElementLabelFnType;
  elementPrevBtn?: ElementButtonFnType;
  elementNextBtn?: ElementButtonFnType;
  setMonth: (date: React.SetStateAction<Moment>) => void;
  onChangeMonth: ((date: Moment) => void) | undefined;
}
export interface CalendarRenderBodyProps {
  month: Moment;
  selected: Moment;
  onlyMonth: boolean;
  elementTitle?: (() => void) | false;
  elementCell?: () => void;
  setSelected: (date: React.SetStateAction<Moment>) => void;
  onChange?: (date: Moment) => void;
}