import toast from "react-hot-toast";

export const toastSuccess = (message: string) => {
  toast.success(message, {
    duration: 3000,
    style: {
      background: "#4CAF50",
      color: "white",
      fontSize: "14px",
      padding: "12px 16px",
      borderRadius: "8px"
    },
    iconTheme: {
      primary: "white",
      secondary: "#4CAF50",
    },
  });
};

export const toastError = (message: string) => {
  toast.error(message, {
    duration: 4000,
    style: {
      background: "#f44336",
      color: "white",
      fontSize: "14px",
      padding: "12px 16px",
      borderRadius: "8px"
    },
    iconTheme: {
      primary: "white",
      secondary: "#f44336",
    },
  });
};
