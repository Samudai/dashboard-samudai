import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { useClickOutside } from 'hooks/useClickOutside';
import CloseButton from 'ui/@buttons/Close/Close';
import PlusIcon from 'ui/SVG/PlusIcon';
import css from './multi-select.module.scss';
import { DiscussionType } from 'utils/types/Discussions';

type BaseObject = { value: string; label: string };

interface MultiSelectProps<T extends BaseObject> {
    className?: string;
    title?: string;
    data: T[];
    offerHints?: string[];
    formatOption?: (item: T) => JSX.Element;
    onChange: (data: T[]) => void;
}

function MultiSelect<T extends BaseObject>({
    className,
    title,
    formatOption,
    offerHints = [],
    data,
    onChange,
}: MultiSelectProps<T>) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [inputValue, setInputValue] = useState('');
    const [isInput, setIsInput] = useState(false);
    const [hints, setHints] = useState<string[]>([]);
    const ref = useClickOutside<HTMLLIElement>(() => setIsInput(false));

    const getHints = () => {
        const value = inputValue.trim().toLowerCase();
        if (value === '') {
            if (hints.length) {
                return setHints([]);
            }
        }
        const offers = offerHints.filter((hint) => hint.toLowerCase().includes(value));
        if (value.length > 2) {
            offers.push(value);
        }
        setHints(offers.length ? offers : [inputValue]);
    };

    const addItem = (label: string) => {
        setIsInput(false);
        onChange([...data, { value: Date.now().toString(), label } as T]);
    };

    const removeItem = (item: T) => {
        onChange(data.filter((i) => i.value !== item.value));
    };

    useEffect(() => {
        if (isInput && inputRef.current) {
            inputRef.current.focus();
        } else if (!isInput) {
            setInputValue('');
        }
    }, [isInput]);

    // useEffect(() => {
    //     if (inputRef.current) {
    //         inputRef.current.onkeydown();
    //     }
    // }, [inputRef]);

    useEffect(() => {
        getHints();
    }, [inputValue]);

    return (
        <div className={clsx(css.minput, className)}>
            {title && <h3 className={css.minput_title}>{title}</h3>}
            <div className={css.minput_box}>
                <ul className={css.minput_list}>
                    {data?.map((item) => {
                        return (
                            <li className={css.minput_item} key={item.value}>
                                {formatOption 
                                    ? formatOption(item) 
                                    : <span>{item.label}</span>
                                }
                                {!Object.values(DiscussionType).includes(item.label as any) && <CloseButton
                                    onClick={removeItem.bind(null, item)}
                                    className={css.minput_closeBtn}
                                />}
                            </li>
                        );
                    })}
                    {!isInput && (
                        <li className={`${css.minput_item} ${css.minput_itemTag}`}>
                            <button
                                className={css.minput_addTag}
                                onClick={setIsInput.bind(null, true)}
                            >
                                <PlusIcon />
                                <span>Add Tag</span>
                            </button>
                        </li>
                    )}
                    {isInput && (
                        <li ref={ref} className={`${css.minput_item} ${css.minput_itemInput}`}>
                            <input
                                ref={inputRef}
                                value={inputValue}
                                onChange={(ev) => setInputValue(ev.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter') {
                                        event.preventDefault();
                                        addItem.bind(null, inputValue)();
                                    }
                                }}
                                placeholder='Select or Add Tag'
                                className={css.minput_input}
                            />
                            {!!hints.length && (
                                <ul className={css.minput_hint_list}>
                                    {hints.map((hint, id) => (
                                        <li
                                            onClick={addItem.bind(null, hint)}
                                            className={css.minput_hint_item}
                                            key={`${hint}-${id}`}
                                        >
                                            <span>{hint}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
}

export default MultiSelect;
