import Button from "@/components/common/Button";
import PageTitle from "@/components/common/PageTitle";

import CustomerTable from "@/components/customers/CustomerTable";
import Link from "next/link";

export default function CustomersPage() {
  return (
    <div className="p-8">

      <PageTitle
        title="Customers"
        subtitle="Manage your customer database."
        action={
          <Link href="/customers/add">
            <Button>
              + Add Customer
            </Button>
          </Link>
        }
      />

      <CustomerTable />

    </div>
  );
}