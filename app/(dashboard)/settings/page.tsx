import PageTitle from "@/components/common/PageTitle";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

export default function SettingsPage() {
  return (
    <div className="space-y-8 p-8">
      <PageTitle
        title="Settings"
        subtitle="Manage application settings"
      />

      <div className="rounded-2xl bg-white p-8 shadow-sm border space-y-6">

        <Input
          label="Company Name"
          placeholder="Enter company name"
        />

        <Input
          label="Company Email"
          type="email"
          placeholder="company@example.com"
        />

        <Input
          label="Phone Number"
          placeholder="+91 9876543210"
        />

        <Input
          label="Website"
          placeholder="https://example.com"
        />

        <Input
          label="Address"
          placeholder="Company Address"
        />

        <div className="flex justify-end">
          <Button>
            Save Changes
          </Button>
        </div>

      </div>
    </div>
  );
}