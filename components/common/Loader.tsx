import clsx from "clsx";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
}

export default function Loader({
  size = "md",
}: LoaderProps) {
  return (
    <div className="flex items-center justify-center">

      <div
        className={clsx(
          "animate-spin rounded-full border-4 border-blue-200 border-t-blue-600",

          {
            "h-5 w-5": size === "sm",

            "h-8 w-8": size === "md",

            "h-12 w-12": size === "lg",
          }
        )}
      />

    </div>
  );
}