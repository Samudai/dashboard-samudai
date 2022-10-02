import { StylesConfig } from 'react-select';
import colors from 'root/constants/colors';

export const paymentsSelectStyles: StylesConfig<any> = {
  indicatorSeparator: () => ({
    display: 'none',
  }),
  control: (_, state) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 53,
    padding: '8px 20px',
    cursor: 'pointer',
    backgroundColor: colors.blackMain,
    borderRadius: 15,
    position: 'relative',
    zIndex: state.isFocused ? 100 : 2,
  }),
  valueContainer: () => ({
    height: '100%',
    maxWidth: '100%',
    flexGrow: 1,
    display: 'flex',
    alignItems: 'center',
  }),
  singleValue: () => ({}),
  indicatorsContainer: () => ({
    padding: 0,
  }),
  dropdownIndicator: () => ({
    "svg": {
      width: 22,
      height: 22,
      fill: colors.darkGray,
    }
  }),
  menu: (_, state) => ({
    background: colors.blackMain,
    position: 'absolute',
    left: 0,
    top: 'calc(100% - 22px)',
    padding: '22px 0 0',
    borderRadius: '0 0 15px 15px',
    zIndex: 1,
    width: '100%',
  }),
  menuList: () => ({
    borderRadius: 'inherit',
  }),
  option: (_, state) => ({
    background: 'transparent',
    minHeight: 48,
    padding: '8px 20px',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    ':hover': state.isSelected
      ? {}
      : {
          backgroundColor: '#212325',
        },
    ':last-child': {
      borderRadius: 'inherit',
    },
    pointerEvents: state.isSelected ? 'none' : undefined,
    opacity: state.isSelected ? 0.3 : 1,
  }),
};
