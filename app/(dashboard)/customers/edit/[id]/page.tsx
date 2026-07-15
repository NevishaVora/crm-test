import PageTitle from "@/components/common/PageTitle";
import CustomerForm from "@/components/customers/CustomerForm";

import { customers } from "@/data/customers";

interface Props {
  params: {
    id: string;
  };
}

export default function EditCustomerPage({
  params,
}: Props) {
  const customer = customers.find(
    (item) => item.id === Number(params.id)
  );

  if (!customer) {
    return <div>Customer Not Found</div>;
  }

  return (
    <div className="space-y-8">

      <PageTitle
        title="Edit Customer"
        subtitle="Update customer information."
      />

      <CustomerForm
        defaultValues={{
          firstName: customer.firstName,
          lastName: customer.lastName,
          email: customer.email,
          phone: customer.phone,
          company: customer.company,
          city: customer.city,
          status: customer.status,
        }}
      />

    </div>
  );
}