import Badge from "@/components/common/Badge";
import Card from "@/components/common/Card";

interface EnquiryCardProps {
  name: string;
  email: string;
  phone: string;
  source: string;
  status: string;
}

export default function EnquiryCard({
  name,
  email,
  phone,
  source,
  status,
}: EnquiryCardProps) {
  return (
    <Card>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base sm:text-lg font-bold text-slate-900">
            {name}
          </h2>

          <p className="mt-1 truncate text-xs sm:text-sm text-slate-500">
            {email}
          </p>
        </div>

        <div className="self-start">
          <Badge
            variant={
              status === "New"
                ? "primary"
                : status === "Follow Up"
                ? "warning"
                : "success"
            }
          >
            {status}
          </Badge>
        </div>

      </div>

      {/* Details */}
      <div className="mt-5 sm:mt-6 space-y-3">

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm sm:text-base text-slate-500">
            Phone
          </span>

          <span className="truncate text-sm sm:text-base font-medium text-right">
            {phone}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm sm:text-base text-slate-500">
            Source
          </span>

          <span className="truncate text-sm sm:text-base font-medium text-right">
            {source}
          </span>
        </div>

      </div>
    </Card>
  );
}