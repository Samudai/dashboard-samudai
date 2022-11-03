import { StylesConfig } from 'react-select';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import { selectStyles as selectStyles1 } from 'root/constants/selectStyles1';

export const selectRoleStyles: StylesConfig<any> = {
  ...selectStyles,
  control: (base, state) => ({
    ...base,
    ...selectStyles.control?.(base, state),
    padding: '8px 14px',
  }),
  input: (base, state) => ({
    ...base,
    ...selectStyles.input?.(base, state),
    color: colors.white,
  }),
  multiValue: (base) => ({
    display: 'flex',
    alignItems: 'center',
    background: colors.black,
    borderRadius: 15,
    padding: '5px 12px',
    margin: '2px',
  }),
  multiValueRemove: (base) => ({
    background: 'transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5,
    svg: {
      fill: colors.darkGray,
    },
  }),
  multiValueLabel: () => ({
    color: colors.white,
  }),
  clearIndicator: (base) => ({
    ...base,
    svg: {
      transition: 'fill .1s ease-out',
      fill: colors.darkGray,
    },
    ':hover svg': {
      fill: colors.white,
    },
  }),
  menu: (base, state) => ({
    ...base,
    ...selectStyles.menu?.(base, state),
    top: '100%',
    padding: '12px 0',
    borderRadius: 25,
  }),
  option: (base, state) => ({
    ...base,
    ...selectStyles.option?.(base, state),
    borderRadius: 15,
    ':last-child': {
      borderRadius: 15,
    },
    ':hover': state.isSelected
      ? {}
      : {
          backgroundColor: colors.black,
        },
  }),
};
export const selectRoleStyles1: StylesConfig<any> = {
  ...selectStyles1,
  control: (base, state) => ({
    ...base,
    ...selectStyles1.control?.(base, state),
    padding: '8px 14px',
  }),
  input: (base, state) => ({
    ...base,
    ...selectStyles1.input?.(base, state),
    color: colors.white,
  }),
  multiValue: (base) => ({
    display: 'flex',
    alignItems: 'center',
    background: colors.black,
    borderRadius: 15,
    padding: '5px 12px',
    margin: '2px',
  }),
  multiValueRemove: (base) => ({
    background: 'transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5,
    svg: {
      fill: colors.darkGray,
    },
  }),
  multiValueLabel: () => ({
    color: colors.white,
  }),
  clearIndicator: (base) => ({
    ...base,
    svg: {
      transition: 'fill .1s ease-out',
      fill: colors.darkGray,
    },
    ':hover svg': {
      fill: colors.white,
    },
  }),
  menu: (base, state) => ({
    ...base,
    ...selectStyles1.menu?.(base, state),
    top: '100%',
    padding: '12px 0',
    borderRadius: 25,
  }),
  option: (base, state) => ({
    ...base,
    ...selectStyles1.option?.(base, state),
    borderRadius: 15,
    ':last-child': {
      borderRadius: 15,
    },
    ':hover': state.isSelected
      ? {}
      : {
          backgroundColor: colors.black,
        },
  }),
};
