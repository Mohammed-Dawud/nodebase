import { RegisterForm } from "@/features/auth/components/register-form"; // adjust path if needed
import { requireUnauth } from "@/lib/auth-utils";

const Page = async() => {
  await requireUnauth();
  return (
    <div>
      <RegisterForm />
    </div>
  );
};

export default Page;