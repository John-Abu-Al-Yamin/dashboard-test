import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Mail } from "lucide-react"

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      console.log("[v0] Password reset requested for:", email)
      navigate("/otp-verification") // 🔹 الانتقال لصفحة OTP بعد الإرسال
    }, 1000)
  }

  return (
    <Card className="w-full bg-transparent border-none shadow-none max-w-md  dark:bg-card  border border-border dark:border-border">
      <CardHeader className="space-y-1">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-primary dark:bg-primary rounded-lg flex items-center justify-center">
            <Mail className="w-6 h-6 text-primary-foreground dark:text-primary-foreground" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-center text-foreground dark:text-foreground">
          Forgot password?
        </CardTitle>
        <CardDescription className="text-center text-muted-foreground dark:text-muted-foreground">
          No worries, we'll send you reset instructions
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground dark:text-foreground">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground dark:text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 bg-background dark:bg-background border-border dark:border-border text-foreground dark:text-foreground placeholder:text-muted-foreground dark:placeholder:text-muted-foreground"
                required
              />
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col my-3">
          <Button
            type="submit"
            className="w-full bg-primary dark:bg-primary text-primary-foreground dark:text-primary-foreground hover:bg-primary/90 dark:hover:bg-primary/90"
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Reset password"}
          </Button>

          <Link to="/login" className="w-full">
            <Button variant="ghost" className="w-full mt-2 text-foreground dark:text-foreground hover:bg-accent dark:hover:bg-accent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to login
            </Button>
          </Link>
        </CardFooter>
      </form>
    </Card>
  )
}
