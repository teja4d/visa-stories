import { useEffect } from "react";
import { BiCopy } from "react-icons/bi";

type Props = {
  message: string;
  onClose:()=>void;
  variant?:"success"|"error"|"info"|"warning"
}

function ToastNotification({ message,onClose,variant }:Props) {

  // set the color based on variant
  const color = variant === "success" ? "bg-green-200" : variant === "error" ? "bg-red-500" : variant === "info" ? "bg-blue-500" : variant === "warning" ? "bg-yellow-500" : "bg-gray-100";
  //set the text color also
  const textcolor = variant === "success" ? "text-green-700" : variant === "error" ? "text-red-700" : variant === "info" ? "text-blue-700" : variant === "warning" ? "text-yellow-700" : "text-gray-700";

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const toast = document.getElementById("toast-simple");
      if (toast) {
        toast.classList.add("hidden")
        onClose()
      };
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [onClose]);

  return (
    <div
      id="toast-simple"
      className={`fixed top-14 left-1/2 transform -translate-x-1/2 flex items-center w-full max-w-xs p-2 space-x-4 text-gray-500 ${color} divide-x divide-gray-200 rounded-lg shadow`}
      role="alert"
    >
      <BiCopy
      className={`w-6 h-6 ${textcolor} ${color}`}
      aria-hidden="true"
    />
      <div className={`pl-4 text-sm font-normal ${textcolor}`}>{message}</div>
    </div>
  );
}

export default ToastNotification;