import { Navigation } from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import Button from 'ui/Button/Button';
import NavButton from 'ui/NavButton/NavButton';
import ClockIcon from 'ui/SVG/ClockIcon';
import Input from 'ui/Search/Input';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { useEffect, useState } from 'react';
import { IEvent } from 'root/@types/Event';
import { selectCEEvent, toggleCreateEditEvent } from 'store/features/popup/slice';
import covers_data from './covers_data';
import { CreateEditEventType } from 'store/features/popup/types';
import Popup from '../components/Popup/Popup';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';

const CreateEditPopup: React.FC = (props) => {
  const [popupData, setPopupData] = useState<CreateEditEventType | null>(null);
  const popup = useTypedSelector(selectCEEvent);
  const [formData, setFormData] = useState<any>({
    id: Date.now(),
    location: popup.data?.location || '',
    time: popup.data?.time || '02:00 PM',
    title: popup.data?.title || '',
  });
  const dispatch = useTypedDispatch();

  const onClose = () => {
    dispatch(toggleCreateEditEvent({ data: null, type: null, active: false }));
  };

  const coverSlider: SwiperProps = {
    slidesPerView: 9,
    allowTouchMove: false,
    modules: [Navigation],
    navigation: {
      prevEl: '.ce-event__nav_prev',
      nextEl: '.ce-event__nav_next',
    },
  };

  const onCreateEvent = (e: React.FormEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };
  const onEditEvent = (e: React.FormEvent<HTMLButtonElement>) => {
    e.preventDefault();
    console.log(formData.id);
  };

  const onChangeLocation = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev: any) => ({ ...prev, location: e.target.value }));
  };
  const onChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev: any) => ({ ...prev, title: e.target.value }));
  };
  const onChangeTime = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev: any) => ({ ...prev, time: e.target.value }));
  };

  useEffect(() => {
    if(popup.active) {
      setPopupData(popup);
    }
  }, [popup]);

  return (
    <Popup className="ce-event" onClose={onClose}>
      <form className="ce-event__form">
        <PopupTitle
          title={popupData?.type + ' Event'}
          icon="/img/icons/wall-clock.png"
        />

        <PopupSubtitle className="ce-event__subtitle_title" text="Title" />

        <Input
          className="ce-event__input"
          value={formData.title}
          inputProps={{
            placeholder: 'Event Title',
            onChange: onChangeTitle,
          }}
        />

        <PopupSubtitle className="ce-event__subtitle_cover" text="Add cover" />

        <div className="ce-event__covers">
          <NavButton
            className="ce-event__nav ce-event__nav_prev"
            type="button"
          />
          <Swiper className="ce-event__swiper" {...coverSlider}>
            {covers_data.map((icon, id) => (
              <SwiperSlide className="ce-event__slide" key={id}>
                <button className="ce-event__btn">
                  <img src={icon} alt="icon" />
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
          <NavButton
            className="ce-event__nav ce-event__nav_next"
            variant="next"
            type="button"
          />
        </div>

        <div className="ce-event__horizontal">
          <div className="ce-event__col">
            <PopupSubtitle text="Time" />
            <Input
              value={formData.time}
              className="ce-event__time"
              controls={<ClockIcon />}
              inputProps={{
                disabled: true,
                onChange: onChangeTime,
              }}
            />
          </div>
          <div className="ce-event__col">
            <PopupSubtitle text="Location" />
            <Input
              value={formData.location}
              inputProps={{
                placeholder: 'Location',
                onChange: onChangeLocation,
              }}
            />
          </div>
        </div>

        {popupData?.type === 'create' ? (
          <Button
            className="ce-event__submit"
            color="lavender"
            onClick={onCreateEvent}
          >
            <span>Create</span>
          </Button>
        ) : (
          <Button
            className="ce-event__submit"
            color="orange"
            onClick={onEditEvent}
          >
            <span>Edit</span>
          </Button>
        )}
      </form>
    </Popup>
  );
};

export default CreateEditPopup;
