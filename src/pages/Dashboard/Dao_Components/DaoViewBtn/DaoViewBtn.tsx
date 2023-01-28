import { useEffect, useRef, useState } from 'react';
import { selectActiveDao } from '../../../../store/features/common/slice';
import { createDashboardRequest } from '../../../../store/services/Dashboard/model';
import { toast } from '../../../../utils/toast';
import {
  Dashboard,
  DashboardResponse,
} from '@samudai_xyz/gateway-consumer-types/dist/types';
import clsx from 'clsx';
import {
  appendView,
  changeActiveView,
  selectDaoViewActive,
  selectDaoViews,
} from 'store/features/dao/slice';
import { useCreateDashboardMutation } from 'store/services/Dashboard/dashboard';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import DeleteView from 'components/@popups/DeleteView/DeleteView';
import CloseButton from 'ui/@buttons/Close/Close';
import Radio from 'ui/@form/Radio/Radio';
import Select from 'ui/@form/Select/Select';
import TextInput from 'ui/@form/TextInput/TextInput';
import PenIcon from 'ui/SVG/PenIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import { IView } from 'utils/types/DAO';
import './DaoViewBtn.scss';

const DaoViewBtn: React.FC = () => {
  const deleteView = usePopup();
  const [buttonDisabled, setButtonDisabled] = useState<boolean>(false);
  const [removeView, setRemoveView] = useState<IView | null>(null);
  const selectRef = useRef<HTMLDivElement>(null);
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const { id, name } = useTypedSelector(selectDaoViewActive);
  const [createDashboard] = useCreateDashboardMutation();
  const views = useTypedSelector(selectDaoViews);
  const [viewsLocal, setViewsLocal] = useState(views);
  const [editView, setEditView] = useState<(typeof views)[0] | null>(null);
  const dispatch = useTypedDispatch();
  const activeDao = useTypedSelector(selectActiveDao);

  const handleCreateView = async () => {
    try {
      toast('Attention', 500, 'Please wait', 'Creating a New View for the dashboard')();
      setButtonDisabled(true);
      const payload: createDashboardRequest = {
        dashboard: {
          dao_id: activeDao,
          dashboard_name: 'DAO Dashboard',
          description: 'DAO Default Dashboard',
          default: false,
          visibility: 'public',
        },
      };
      const newDashboard = await createDashboard(payload).unwrap();
      console.log(newDashboard.data.dashboard);
      dispatch(appendView(newDashboard.data.dashboard));
      setButtonDisabled(false);
    } catch (err) {
      console.log(err);
      toast(
        'Failure',
        500,
        'Error creating dashboard',
        'Failed to create a new dashboard'
      )();
      setButtonDisabled(false);
    }
  };

  const handleChangeView = (viewId: string) => {
    if (viewId !== id) {
      dispatch(changeActiveView(viewId));
    }
  };

  const handleRemoveView = (view: IView) => {
    setRemoveView(view);
    deleteView.open();
  };

  const handleToggleSelect = () => {
    setActiveSelect(!activeSelect);
  };

  const handleCloseOutside = (e: MouseEvent) => {
    if (deleteView.active) return;
    const selectEl = selectRef.current;
    if (selectEl && !e.composedPath().includes(selectEl)) {
      setActiveSelect(false);
    }
  };

  const handleChangeViewValue = (viewId: string, value: string) => {
    setViewsLocal(
      viewsLocal.map((view) => (view.id === viewId ? { ...view, name: value } : view))
    );
  };

  const handleClearViewValue = () => {
    if (editView) {
      let foundView = views.find((view) => view.id === editView.id);
      if (foundView) {
        setViewsLocal(
          viewsLocal.map((view) =>
            view.id === editView.id ? { ...view, name: foundView!.name } : view
          )
        );
      }
      setEditView(null);
    }
  };

  console.log(editView);

  useEffect(() => {
    setViewsLocal(views);
  }, [views]);

  return (
    <div
      className={clsx('page-dao-view__select', activeSelect && 'active')}
      ref={selectRef}
    >
      <Select.Button
        className="page-dao-view__select-btn"
        onClick={handleToggleSelect}
        arrow
      >
        <span>{name}</span>
      </Select.Button>
      <Select.List
        className="page-dao-view__select-list"
        active={activeSelect}
        onClickOutside={handleCloseOutside}
      >
        {viewsLocal.map((view: IView) => {
          const active = view.id === id;

          return (
            <Select.Item
              className={clsx('page-dao-view__select-item', { active })}
              key={view.id}
            >
              <Radio
                value={view.id}
                checked={active}
                onChange={() => handleChangeView(view.id)}
              />

              <TextInput
                className="page-dao-view_select-item-content-input"
                classNameAll="page-dao-view_select-item-content-name"
                value={view.name}
                onInputChange={(data) => handleChangeViewValue(view.id, data)}
                onFocus={() => setEditView(view)}
                onBlur={() => setEditView(editView?.id === view.id ? null : editView)}
                onSubmit={() => alert('submit')}
                onClear={handleClearViewValue}
                isActive={editView?.id === view.id}
              />
              {!active && editView?.id !== view.id && (
                <CloseButton
                  className="page-dao-view__select-remove"
                  onClick={() => handleRemoveView(view)}
                />
              )}
            </Select.Item>
          );
        })}
        <Select.After className="page-dao-view__after">
          <button
            className="page-dao-view__create-view"
            disabled={buttonDisabled}
            onClick={handleCreateView}
          >
            <PlusIcon />
            <span>Create</span>
          </button>
        </Select.After>
      </Select.List>
      <DeleteView
        view={removeView}
        active={deleteView.active}
        onClose={deleteView.close}
      />
    </div>
  );
};

export default DaoViewBtn;
