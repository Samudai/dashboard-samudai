import { Navigation } from 'swiper';
import { Swiper, SwiperProps, SwiperSlide } from 'swiper/react';
import Button from 'ui/Button/Button';
import NavButton from 'ui/NavButton/NavButton';
import { Popup, PopupSubtitle, PopupTitle } from '../components';
import ClockIcon from 'ui/SVG/ClockIcon';
import Input from 'ui/Search/Input';
import { formatCapitalizeFirst } from 'utils/format';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { useState } from 'react';
import { iEvent } from 'root/@types/iEvent';
import { selectCEEvent, toggleCreateEditEvent } from 'store/features/popup/popupSlice';
import covers_data from './covers_data';

const CreateEditPopup: React.FC = (props) => {
  const { type, data } = useTypedSelector(selectCEEvent);
  const [formData, setFormData] = useState<iEvent>({
    id: Date.now(),
    location: data?.location || '',
    time: data?.time || '02:00 PM',
    title: data?.title || '',
  });
  const dispatch = useTypedDispatch();

  const onClose = () => {
    dispatch(toggleCreateEditEvent({ data: null, type: 'none' }));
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
    setFormData((prev) => ({ ...prev, location: e.target.value }));
  };
  const onChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, title: e.target.value }));
  };
  const onChangeTime = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, time: e.target.value }));
  };
  return (
    <Popup className="ce-event" onClose={onClose}>
      <form className="ce-event__form">
        <PopupTitle
          title={formatCapitalizeFirst(type) + ' Event'}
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

        {type === 'create' ? (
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
