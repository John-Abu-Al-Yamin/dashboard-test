import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, Shield } from "lucide-react";
import { toast } from "sonner";

export function OtpVerificationForm() {
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleChange = (index, value) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value.length === 1 && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // لو كتب الـ 6 أرقام
    if (newOtp.every((num) => num !== "")) {
      navigate("/reset-password");
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const isComplete = otp.every((num) => num !== "");
    if (!isComplete) {
      toast.error("من فضلك أدخل كل الـ 6 أرقام");
      return;
    }

    navigate("/reset-password");
  };

  return (
    <Card className="w-full max-w-md bg-white border-black/10">
      <CardHeader className="space-y-1">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-center text-black">
          Verify your identity
        </CardTitle>
        <CardDescription className="text-center text-black/60">
          Enter the 6-digit code sent to your email
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* مربعات الكود */}
        <div className="flex justify-center gap-2">
          {[...Array(6)].map((_, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={otp[index]}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 text-center text-2xl font-bold bg-white border border-black/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-black"
            />
          ))}
        </div>

        {/* المؤقت أو إعادة الإرسال */}
        <div className="text-center">
          <p className="text-sm text-black/60">
            Resend code in <span className="font-medium text-black">60s</span>
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col space-y-3">
        <Button
          onClick={handleVerify}
          className="w-full bg-black text-white hover:bg-black/90"
        >
          Verify code
        </Button>
        <Link to="/login" className="w-full">
          <Button variant="ghost" className="w-full text-black hover:bg-black/5">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to login
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
