import React, { useState } from "react";

type useInputOutput<T> = [
  string,
  (e: React.ChangeEvent<T>) => void,
  string
];

type Input = HTMLInputElement | HTMLTextAreaElement;

function useInput<T extends Input = HTMLInputElement>(value: string): useInputOutput<T> {
  const [data, setData] = useState<string>(value);

  const clearData = data.trim();

  const onChange = (e: React.ChangeEvent<T>) => {
    setData(e.target.value);
  };

  return [data, onChange, clearData];
}

export default useInput;