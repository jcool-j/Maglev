import React from 'react';
import { Field } from './Field';

/** API key. Hidden as you type. It is saved in the phone's secure storage only after the model test passes. */
export function KeyField({ value, onChange, editable = true }: { value: string; onChange: (t: string) => void; editable?: boolean }) {
  return (
    <Field
      label="מפתח API"
      value={value}
      onChangeText={onChange}
      secure
      editable={editable}
      placeholder="הדבק את המפתח שלך"
      caption="נשמר באחסון המאובטח של הטלפון הזה. לעולם לא נשלח לשום מקום חוץ מהספק."
      testID="assistant-key"
    />
  );
}
