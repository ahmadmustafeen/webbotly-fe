import OtpVerificationForm from "@/app/components/auth/otp-verification-form";

export const metadata = {
  title: "Verify OTP | WebBotly",
  description: "Verify your email with the one-time password.",
};

export default function OtpVerificationPage() {
  return <OtpVerificationForm />;
}
