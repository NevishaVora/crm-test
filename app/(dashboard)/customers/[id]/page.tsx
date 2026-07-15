import {
  Mail,
  Phone,
  Building2,
  MapPin,
  Calendar,
  User,
  ArrowLeft,
} from "lucide-react";

import Link from "next/link";

import Badge from "@/components/common/Badge";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import PageTitle from "@/components/common/PageTitle";

import { customers } from "@/data/customers";

interface Props {
  params: {
    id: string;
  };
}

export default function CustomerDetailsPage({
  params,
}: Props) {
  const customer = customers.find(
    (item) => item.id === Number(params.id)
  );

  if (!customer) {
    return (
      <div className="py-20 text-center">

        <h1 className="text-3xl font-bold">
          Customer Not Found
        </h1>

      </div>
    );
  }

  return (
    <div className="space-y-8">

      <PageTitle
        title="Customer Details"
        subtitle="Complete customer information"
        action={
          <Link href="/customers">
            <Button variant="outline">
              <ArrowLeft size={18} />
              Back
            </Button>
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">

        {/* Left */}

        <Card className="text-center">

          <div className="flex flex-col items-center">

            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-blue-600 text-4xl font-bold text-white">

              {customer.firstName.charAt(0)}

            </div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900">

              {customer.firstName} {customer.lastName}

            </h2>

            <p className="mt-2 text-slate-500">

              {customer.company}

            </p>

            <div className="mt-6">

              <Badge
                variant={
                  customer.status === "Active"
                    ? "success"
                    : customer.status === "Pending"
                    ? "warning"
                    : "danger"
                }
              >
                {customer.status}
              </Badge>

            </div>

          </div>

        </Card>

        {/* Right */}

        <Card
          className="lg:col-span-2"
          title="Personal Information"
          subtitle="Customer basic details"
        >

          <div className="grid gap-6 md:grid-cols-2">

            <InfoItem
              icon={<User size={18} />}
              label="First Name"
              value={customer.firstName}
            />

            <InfoItem
              icon={<User size={18} />}
              label="Last Name"
              value={customer.lastName}
            />

            <InfoItem
              icon={<Mail size={18} />}
              label="Email"
              value={customer.email}
            />

            <InfoItem
              icon={<Phone size={18} />}
              label="Phone"
              value={customer.phone}
            />

            <InfoItem
              icon={<Building2 size={18} />}
              label="Company"
              value={customer.company}
            />

            <InfoItem
              icon={<MapPin size={18} />}
              label="City"
              value={customer.city}
            />

            <InfoItem
              icon={<Calendar size={18} />}
              label="Created At"
              value={customer.createdAt}
            />

          </div>

        </Card>

      </div>

    </div>
  );
}

interface InfoProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function InfoItem({
  icon,
  label,
  value,
}: InfoProps) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5">

      <div className="mb-3 flex items-center gap-2 text-slate-500">

        {icon}

        <span className="text-sm font-medium">
          {label}
        </span>

      </div>

      <h3 className="text-lg font-semibold text-slate-900">

        {value}

      </h3>

    </div>
  );
}