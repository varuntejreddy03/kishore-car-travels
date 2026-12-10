import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      position="top-center"
      richColors
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white group-[.toaster]:text-[#1A1A1A] group-[.toaster]:border-slate-200 group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-[#5B6472]",
          actionButton:
            "group-[.toast]:bg-[#FD5403] group-[.toast]:text-white",
          cancelButton:
            "group-[.toast]:bg-[#F7F8FB] group-[.toast]:text-[#5B6472]",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
