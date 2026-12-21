import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react";

const Toaster = ({ ...props }) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={{
        "--normal-bg": "#FFFFFF",
        "--normal-text": "#111827",
        "--normal-border": "#E5E7EB",
        "--border-radius": "8px",
      }}
      toastOptions={{
        classNames: {
          toast:
            "bg-white text-[#5C5F6A] border border-[#E5E7EB] shadow-md rounded-md",
          title: "text-[#111827] font-medium",
          description: "text-[#5C5F6A]",
          actionButton: "bg-black text-white hover:bg-gray-800",
          cancelButton: "bg-gray-100 text-[#5C5F6A]",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
