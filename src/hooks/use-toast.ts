"use client";

import { toast, ToastT } from "sonner";

type TToast = {
  title: string;
  description: string;
  position?:
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "top-center"
    | "bottom-center";
};

export const useToast = () => {
  const toastInfo = (data: TToast) => {
    const { title, description, position } = data;
    toast.info(title, {
      position: position ?? "top-right",
      description,
    });
  };

  const toastSuccess = (data: TToast) => {
    const { title, description, position } = data;
    toast.success(title, {
      position: position ?? "top-right",
      description,
    });
  };

  const toastError = (data: TToast) => {
    const { title, description, position } = data;
    toast.error(title, {
      position: position ?? "top-right",
      description,
    });
  };

  const toastWarning = (data: TToast) => {
    const { title, description, position } = data;
    toast.warning(title, {
      position: position ?? "top-right",
      description,
    });
  };

  return {
    toastInfo,
    toastSuccess,
    toastError,
    toastWarning,
  };
};
