import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import TextArea from 'ui/@form/TextArea/TextArea';
import AboutSkeleton from './AboutSkeleton';
import '../../styles/About.scss';

const defaultText =
  'I live in any area that drives experience — whether it’s initial exploration, critically refining user flows and functionality, or polishing the visuals. I help businesses develop their product and iterate quickly to deliver meaningful, successful results.';

const About: React.FC = () => {
  const ref = useRef<HTMLTextAreaElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState<string>(defaultText);
  const [value, setValue] = useState<string>(defaultText);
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
    return () => document.body.removeEventListener('click', onClickOutsideInput);
  }, [isEditable, value]);

  return (
    <Block className="about-dao">
      <Block.Header>
        <Block.Title>About DAO</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="about-dao__content"
          loading={false} // data loading
          skeleton={<AboutSkeleton />}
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
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default About;
