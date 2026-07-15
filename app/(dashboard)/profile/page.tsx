import PageTitle from "@/components/common/PageTitle";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

export default function ProfilePage() {
  return (
    <div className="space-y-8 p-8">
      <PageTitle
        title="Profile"
        subtitle="Manage your profile"
      />

      <div className="rounded-2xl bg-white p-8 shadow-sm border space-y-6">

        <Input
          label="Full Name"
          placeholder="Enter your name"
        />

        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
        />

        <Input
          label="Phone Number"
          placeholder="+91 9876543210"
        />

        <Input
          label="Designation"
          placeholder="Admin"
        />

        <div className="flex justify-end">
          <Button>
            Update Profile
          </Button>
        </div>

      </div>
    </div>
  );
}