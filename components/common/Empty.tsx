import { Inbox } from "lucide-react";

interface EmptyProps {
  title?: string;
  description?: string;
}

export default function Empty({
  title = "No Data Found",
  description = "There is nothing to display.",
}: EmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-8 py-16">

      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">

        <Inbox
          size={40}
          className="text-slate-400"
        />

      </div>

      <h2 className="mt-6 text-xl font-bold text-slate-900">

        {title}

      </h2>

      <p className="mt-2 max-w-md text-center leading-7 text-slate-500">

        {description}

      </p>

    </div>
  );
}