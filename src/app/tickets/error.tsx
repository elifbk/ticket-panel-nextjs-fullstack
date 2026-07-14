"use client";
import React, { FC } from "react";

interface Props {
  error: Error;
  reset: () => void;
}

const Error: FC<Props> = ({ error, reset }) => {
  return (
    <div className="h-full grid place-items-center">
      <div className="text-center space-y-5">
        <h1 className="font-semibold text-white text-lg">
          We're sorry, an error occurred
        </h1>
        <p className="bg-red-600/20 p-2 rounded-lg text-white">
          {error.message}
        </p>
        <button
          onClick={reset}
          className="border rounded-lg py-2 px-4 text-white"
        >
          Retry
        </button>
      </div>
    </div>
  );
};

export default Error;
