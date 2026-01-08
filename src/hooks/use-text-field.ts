import * as React from "react";

type TextFieldElement = HTMLInputElement | HTMLTextAreaElement;

export type TextFieldValidator = (value: string) => string | null | undefined;
export type TextFieldTransformer = (raw: string) => string;

export interface UseTextFieldOptions {
  validate?: TextFieldValidator;
  transform?: TextFieldTransformer;
}

export interface UseTextFieldReturn {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  onChange: (e: React.ChangeEvent<TextFieldElement>) => void;
  onBlur: () => void;
  bind: {
    value: string;
    onChange: (e: React.ChangeEvent<TextFieldElement>) => void;
    onBlur: () => void;
  };
  touched: boolean;
  isDirty: boolean;
  error: string | null;
  isValid: boolean;
  reset: () => void;
  clear: () => void;
}

/**
 * Small helper for "text changes" fields (inputs/textareas):
 * - controlled value + stable onChange
 * - touched + dirty tracking
 * - optional transform/validate
 */
export function useTextField(
  initialValue: string = "",
  options: UseTextFieldOptions = {}
): UseTextFieldReturn {
  const { validate, transform } = options;

  const initialRef = React.useRef(initialValue);
  const [value, setValue] = React.useState(initialValue);
  const [touched, setTouched] = React.useState(false);

  const onChange = React.useCallback(
    (e: React.ChangeEvent<TextFieldElement>) => {
      const raw = e.target.value;
      setValue(transform ? transform(raw) : raw);
    },
    [transform]
  );

  const onBlur = React.useCallback(() => {
    setTouched(true);
  }, []);

  const isDirty = value !== initialRef.current;

  const error = React.useMemo(() => {
    if (!validate) return null;
    return validate(value) ?? null;
  }, [validate, value]);

  const reset = React.useCallback(() => {
    setValue(initialRef.current);
    setTouched(false);
  }, []);

  const clear = React.useCallback(() => {
    setValue("");
    setTouched(false);
  }, []);

  const bind = React.useMemo(
    () => ({ value, onChange, onBlur }),
    [value, onChange, onBlur]
  );

  return {
    value,
    setValue,
    onChange,
    onBlur,
    bind,
    touched,
    isDirty,
    error,
    isValid: !error,
    reset,
    clear,
  };
}

