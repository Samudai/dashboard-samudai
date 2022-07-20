import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { Block } from 'components';
import TextArea from 'ui/TextArea/TextArea';
import AboutDaoSkeleton from './AdoutDaoSkeleton';
import data from './data';
import './AboutDao.scss';

const AboutDao: React.FC = () => {
  const ref = useRef<HTMLTextAreaElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState<string | null>(null);
  const [value, setValue] = useState<string | null>(null);
  const [isEditable, setEditable] = useState<boolean>(false);

  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
  };

  const onClickInputWrapper = () => {
    setEditable(true);
  };

  const onCancel = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.code === 'Escape') {
      setValue(text);
      setEditable(false);
    }
  };

  const onClickOutsideInput = (e: MouseEvent) => {
    if (wrapperRef.current && !e.composedPath().includes(wrapperRef.current)) {
      setEditable(false);
      setText(value);
    }
  };

  useEffect(() => {
    document.body.addEventListener('click', onClickOutsideInput);
    return () =>
      document.body.removeEventListener('click', onClickOutsideInput);
  }, [isEditable, value]);

  useEffect(() => {
    setTimeout(() => {
      setText(data);
      setValue(data);
    }, 2000);
  }, []);

  return (
    <Block className="about-dao">
      <Block.Header>
        <Block.Title>About DAO</Block.Title>
      </Block.Header>
      <Block.Scrollable className="about-dao__content">
        {value === null ? (
          <AboutDaoSkeleton />
        ) : (
          <div
            ref={wrapperRef}
            className={clsx('about-dao__wrapper', { editable: isEditable })}
            onClick={onClickInputWrapper}
            onKeyUp={onCancel}
          >
            <TextArea
              ref={ref}
              value={value}
              onChange={onChange}
              disabled={!isEditable}
            />
          </div>
        )}
      </Block.Scrollable>
    </Block>
  );
};

export default AboutDao;
