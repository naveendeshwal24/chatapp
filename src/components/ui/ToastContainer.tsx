"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearToasts } from "@/store/slices/uiSlice";
import type { RootState } from "@/types";

const ToastContainer: React.FC = () => {
  const dispatch = useDispatch();
  const toasts = useSelector((state: RootState) => state.ui.toasts);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((msg, idx) => (
        <div
          key={idx}
          className="bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg text-sm animate-fade-in"
        >
          {msg}
        </div>
      ))}
      <button
        onClick={() => dispatch(clearToasts())}
        className="text-xs text-gray-400 hover:text-white self-end"
      >
        Dismiss all
      </button>
    </div>
  );
};

export default ToastContainer;
