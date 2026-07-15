import Link from "next/link";

import Button from "@/components/common/Button";
import PageTitle from "@/components/common/PageTitle";

import LeadTable from "@/components/leads/LeadTable";

export default function LeadsPage() {
  return (
    <div className="space-y-8 p-8">
      <PageTitle
        title="Lead Management"
        subtitle="Manage all your business leads."
        action={
          <Link href="/leads/add">
            <Button>
              + Add Lead
            </Button>
          </Link>
        }
      />

      <LeadTable />
    </div>
  );
}