import PageTitle from "@/components/common/PageTitle";
import LeadForm from "@/components/leads/LeadForm";

export default function AddLeadPage() {
  return (
    <div className="space-y-8 p-8">

      <PageTitle
        title="Add Lead"
        subtitle="Create a new lead."
      />

      <LeadForm />

    </div>
  );
}