import Link from "next/link";

import Button from "@/components/common/Button";
import PageTitle from "@/components/common/PageTitle";
import EnquiryTable from "@/components/enquiries/EnquiryTable";

export default function EnquiriesPage() {
  return (
    <div className="space-y-8 p-8">
      <PageTitle
        title="Enquiries"
        subtitle="Manage all customer enquiries from one place."
        action={
          <Link href="/enquiries/add">
            <Button>
              + Add Enquiry
            </Button>
          </Link>
        }
      />

      <EnquiryTable />
    </div>
  );
}