import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, Lock } from "lucide-react";

export function ResetPasswordForm() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      toast.error("من فضلك اكتب كلمة السر");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("كلمة السر لازم تكون 6 أحرف أو أرقام على الأقل");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("كلمات السر غير متطابقة");
      return;
    }

    toast.success("تم تغيير كلمة السر بنجاح");
    setTimeout(() => navigate("/"), 1200);
  };

  return (
    <Card className="w-full max-w-md bg-transparent border-none shadow-none dark:bg-card  border border-border dark:border-border">
      <CardHeader className="space-y-1">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-primary dark:bg-primary rounded-lg flex items-center justify-center">
            <Lock className="w-6 h-6 text-primary-foreground dark:text-primary-foreground" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-center text-foreground dark:text-foreground">
          Reset your password
        </CardTitle>
        <CardDescription className="text-center text-muted-foreground dark:text-muted-foreground">
          Enter and confirm your new password
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newPassword" className="text-foreground dark:text-foreground">
              New password
            </Label>
            <Input
              id="newPassword"
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="bg-background dark:bg-background border-border dark:border-border text-foreground dark:text-foreground placeholder:text-muted-foreground dark:placeholder:text-muted-foreground"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-foreground dark:text-foreground">
              Confirm password
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="bg-background dark:bg-background border-border dark:border-border text-foreground dark:text-foreground placeholder:text-muted-foreground dark:placeholder:text-muted-foreground"
              required
            />
          </div>
        </CardContent>

        <CardFooter className="flex flex-col my-3">
          <Button
            type="submit"
            className="w-full bg-primary dark:bg-primary text-primary-foreground dark:text-primary-foreground hover:bg-primary/90 dark:hover:bg-primary/90"
          >
            Confirm
          </Button>

          <Link to="/dashboard/overview" className="w-full">
            <Button
              variant="ghost"
              className="w-full text-foreground dark:text-foreground hover:bg-accent dark:hover:bg-accent"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to login
            </Button>
          </Link>
        </CardFooter>
      </form>
    </Card>
  );
}
