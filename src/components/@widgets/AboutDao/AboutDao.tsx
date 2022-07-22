import React, { useEffect, useRef, useState } from 'react';
import AboutDaoSkeleton from './elements/AboutDaoSkeleton';
import clsx from 'clsx';
import useRequest from 'hooks/useRequest';
import { Block, SkeletonContainer } from 'components';
import TextArea from 'ui/TextArea/TextArea';
import data from './data';
import './AboutDao.scss';

const AboutDao: React.FC = () => {
  const ref = useRef<HTMLTextAreaElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState<string>('');
  const [value, setValue] = useState<string>('');
  const [isEditable, setEditable] = useState<boolean>(false);
  const [fetchData, loading] = useRequest(async function () {
    await new Promise((res) => {});
    setText(data);
    setValue(data);
  });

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
    fetchData();
  }, []);

  return (
    <Block className="about-dao">
      <Block.Header>
        <Block.Title>About DAO</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <SkeletonContainer
          className="about-dao__content"
          loading={loading}
          skeleton={<AboutDaoSkeleton />}
        >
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
        </SkeletonContainer>
      </Block.Scrollable>
    </Block>
  );
};

export default AboutDao;
