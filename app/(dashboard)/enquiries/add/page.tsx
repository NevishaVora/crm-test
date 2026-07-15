import PageTitle from "@/components/common/PageTitle";
import EnquiryForm from "@/components/enquiries/EnquiryForm";

export default function AddEnquiryPage() {
  return (
    <div className="space-y-8 p-8">
      <PageTitle
        title="Add Enquiry"
        subtitle="Create a new customer enquiry."
      />

      <EnquiryForm />
    </div>
  );
}