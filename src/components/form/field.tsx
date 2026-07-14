import React, { FC, ReactNode } from "react";

interface Props {
  children: ReactNode;
  label: string;
}

const Field: FC<Props> = ({ children, label }) => {
  return (
    <fieldset>
      <label className="block text-sm mb-1 text-white">
        {label}
        <span className="text-red-500" title="required">
          *
        </span>
      </label>

      {children}
    </fieldset>
  );
};

export default Field;
