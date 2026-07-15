import PageTitle from "@/components/common/PageTitle";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageTitle
        title="Reports"
        subtitle="View business reports and analytics."
      />

      <div className="rounded-2xl border bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-800">
          Reports Page
        </h2>

        <p className="mt-2 text-slate-500">
          Reports module is under development.
        </p>
      </div>
    </div>
  );
}