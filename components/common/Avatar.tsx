import clsx from "clsx";

interface AvatarProps {
  name: string;
  image?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function Avatar({
  name,
  image,
  size = "md",
}: AvatarProps) {
  const initials = name
    .split(" ")
    .map((item) => item[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={clsx(
        "flex items-center justify-center overflow-hidden rounded-full bg-blue-600 font-bold text-white shadow-md",

        {
          "h-8 w-8 text-xs": size === "sm",

          "h-10 w-10 text-sm": size === "md",

          "h-14 w-14 text-lg": size === "lg",

          "h-20 w-20 text-2xl": size === "xl",
        }
      )}
    >
      {image ? (
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover"
        />
      ) : (
        initials
      )}
    </div>
  );
}