import { TextareaHTMLAttributes, useEffect, useRef, useState } from 'react';
import React from 'react';
import clsx from 'clsx';
import { useResize } from 'hooks/useResize';
import './TextArea.scss';
import { IMember } from '@samudai_xyz/gateway-consumer-types';
import { CSSTransition } from 'react-transition-group';

type TextAreaType = TextareaHTMLAttributes<HTMLTextAreaElement> & {
    cancelAutoHeight?: boolean;
    extraText?: string;
    analyticsId?: string;
    onClickPass?: () => void;
    changeColor?: boolean;
    mentionData?: IMember[];
};

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaType>(
    (
        { className, cancelAutoHeight, extraText, changeColor, analyticsId, onClickPass, mentionData, onKeyDown, onChange, ...props },
        ref
    ) => {
        const [isOpen, setIsOpen] = useState(false);
        const { elementRef } = useResize<HTMLTextAreaElement>();

        const [currentIndex, setCurrentIndex] = useState<number | null>(0);
        const liRefs = useRef<(HTMLLIElement | null)[]>([]);
        
        const KEY = { TAB: 9, RETURN: 13, ESC: 27, UP: 38, DOWN: 40 };

        const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
            if (elementRef.current) {
                let cursorPos = elementRef.current.selectionStart;
            }
            onChange?.(e);
        }

        const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
            if (elementRef.current) {
                if (isOpen) {
                    switch(e.key) {
                        case 'Escape': {
                            setIsOpen(false);
                            return 
                        }
                        case ' ': {
                            setIsOpen(false);
                            return 
                        }
                    }
                }
                if (e.key === '@') {
                    setIsOpen(true);
                }
            }
            onKeyDown?.(e);
        }

        useEffect(() => {
            if (mentionData) {
                const handleKeyDown = (e: KeyboardEvent) => {
                    if (e.key === 'ArrowUp' && currentIndex !== null && currentIndex > 0) {
                        setCurrentIndex((prevIndex) => (prevIndex !== null ? prevIndex - 1 : null));
                    } else if (e.key === 'ArrowDown' && currentIndex !== null && currentIndex < mentionData.length - 1) {
                        setCurrentIndex((prevIndex) => (prevIndex !== null ? prevIndex + 1 : null));
                    }
                };

                window.addEventListener('keydown', handleKeyDown);

                return () => {
                    window.removeEventListener('keydown', handleKeyDown);
                };
            }
        }, [currentIndex, mentionData]);

        useEffect(() => {
            if (ref && typeof ref === 'object') {
                ref.current = elementRef.current;
            }
            if (cancelAutoHeight) return;
            const textarea = elementRef.current;
            if (textarea) {
                textarea.style.height = '';
                textarea.style.height = `${textarea.scrollHeight}px`;
            }
        });

        useEffect(() => {
            // Focus the corresponding li element when currentIndex changes
            if (currentIndex !== null && liRefs.current[currentIndex]) {
                liRefs.current[currentIndex]?.focus();
            }
        }, [currentIndex]);

        return (
            <React.Fragment>
                <textarea
                    ref={elementRef}
                    className={clsx('textarea', className)}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    style={{
                        color: changeColor ? '#a0a0a0e0' : '',
                        marginBottom: changeColor ? '5px' : '',
                    }}
                    {...props}
                ></textarea>
                {extraText && (
                    <span
                        style={{
                            font: '400 14px/1.25 "Lato", sans-serif',
                            color: '#FDC087',
                            cursor: 'pointer',
                        }}
                        data-analytics-click={`${analyticsId}`}
                        onClick={onClickPass}
                    >
                        {extraText}
                    </span>
                )}
                <CSSTransition
                    timeout={200}
                    in={isOpen}
                    unmountOnExit
                    mountOnEnter
                >
                    <div className='mention_container'>
                        {!!mentionData?.length && (
                            <ul className={clsx('mention', 'orange-scrollbar')}>
                                {mentionData.map((item, index) => (
                                    <li
                                        className={clsx('mention_list', index === currentIndex && 'focused')}
                                        tabIndex={0}
                                        ref={(el) => (liRefs.current[index] = el)}
                                        onMouseEnter={() => setCurrentIndex(index)}
                                    >
                                        <img
                                            src={item?.profile_picture}
                                            alt="user"
                                            className={clsx("img-cover", 'mention_img')}
                                        ></img>
                                        <div className='mention_info'>
                                            <div className='mention_info_name'>{item.name}</div>
                                            <div className='mention_info_username'>{item.username}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </CSSTransition>
            </React.Fragment>
        );
    }
);

export default TextArea;
