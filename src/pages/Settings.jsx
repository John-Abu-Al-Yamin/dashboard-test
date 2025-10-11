import { useState } from "react";
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Globe, 
  Moon, 
  Sun, 
  Mail,
  Smartphone,
  Key,
  Download,
  Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/_components/theme-provider";
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../_components/LanguageSwitcher';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
    marketing: false
  });

  const [security, setSecurity] = useState({
    twoFactor: true,
    biometric: false,
    autoLogout: true
  });

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSecurityChange = (key) => {
    setSecurity(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="min-h-screen bg-background dark:bg-background p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground dark:text-foreground">{t('settings.title')}</h1>
          <p className="text-muted-foreground dark:text-muted-foreground mt-1">
            {t('settings.manageDescription')}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Profile Settings */}
          <Card className="bg-card dark:bg-card border-border dark:border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-foreground dark:text-foreground">
                <User className="h-5 w-5" />
                <span>Profile</span>
              </CardTitle>
              <CardDescription className="text-muted-foreground dark:text-muted-foreground">
                Update your personal information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground dark:text-foreground">Full Name</Label>
                <Input 
                  id="name" 
                  defaultValue="Wilson Johnson" 
                  className="bg-background dark:bg-background border-border dark:border-border text-foreground dark:text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground dark:text-foreground">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  defaultValue="wilson@example.com" 
                  className="bg-background dark:bg-background border-border dark:border-border text-foreground dark:text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-foreground dark:text-foreground">Phone</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  defaultValue="+1 (555) 123-4567" 
                  className="bg-background dark:bg-background border-border dark:border-border text-foreground dark:text-foreground"
                />
              </div>
              <Button className="w-full bg-primary dark:bg-primary text-primary-foreground dark:text-primary-foreground hover:bg-primary/90 dark:hover:bg-primary/90">
                Save Changes
              </Button>
            </CardContent>
          </Card>

          {/* Theme Settings */}
          <Card className="bg-card dark:bg-card border-border dark:border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-foreground dark:text-foreground">
                {theme === "dark" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                <span>Appearance</span>
              </CardTitle>
              <CardDescription className="text-muted-foreground dark:text-muted-foreground">
                Customize the look and feel of your dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-foreground dark:text-foreground">Dark Mode</Label>
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                    Switch between light and dark themes
                  </p>
                </div>
                <Switch 
                  checked={theme === "dark"} 
                  onCheckedChange={toggleTheme}
                  className="data-[state=checked]:bg-primary dark:data-[state=checked]:bg-primary"
                />
              </div>
              
              <Separator className="bg-border dark:bg-border" />
              
              <div className="space-y-2">
                <Label className="text-foreground dark:text-foreground">{t('settings.language')}</Label>
                <LanguageSwitcher />
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="bg-card dark:bg-card border-border dark:border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-foreground dark:text-foreground">
                <Bell className="h-5 w-5" />
                <span>Notifications</span>
              </CardTitle>
              <CardDescription className="text-muted-foreground dark:text-muted-foreground">
                Choose how you want to be notified
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground dark:text-muted-foreground" />
                  <div>
                    <Label className="text-foreground dark:text-foreground">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                      Receive updates via email
                    </p>
                  </div>
                </div>
                <Switch 
                  checked={notifications.email} 
                  onCheckedChange={() => handleNotificationChange('email')}
                  className="data-[state=checked]:bg-primary dark:data-[state=checked]:bg-primary"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Smartphone className="h-4 w-4 text-muted-foreground dark:text-muted-foreground" />
                  <div>
                    <Label className="text-foreground dark:text-foreground">Push Notifications</Label>
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                      Get notified on your device
                    </p>
                  </div>
                </div>
                <Switch 
                  checked={notifications.push} 
                  onCheckedChange={() => handleNotificationChange('push')}
                  className="data-[state=checked]:bg-primary dark:data-[state=checked]:bg-primary"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <CreditCard className="h-4 w-4 text-muted-foreground dark:text-muted-foreground" />
                  <div>
                    <Label className="text-foreground dark:text-foreground">Transaction Alerts</Label>
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                      Get notified about transactions
                    </p>
                  </div>
                </div>
                <Switch 
                  checked={notifications.sms} 
                  onCheckedChange={() => handleNotificationChange('sms')}
                  className="data-[state=checked]:bg-primary dark:data-[state=checked]:bg-primary"
                />
              </div>
            </CardContent>
          </Card>

          {/* Security */}
          <Card className="bg-card dark:bg-card border-border dark:border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-foreground dark:text-foreground">
                <Shield className="h-5 w-5" />
                <span>Security</span>
              </CardTitle>
              <CardDescription className="text-muted-foreground dark:text-muted-foreground">
                Manage your account security settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Key className="h-4 w-4 text-muted-foreground dark:text-muted-foreground" />
                  <div>
                    <Label className="text-foreground dark:text-foreground">Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                      Add an extra layer of security
                    </p>
                  </div>
                </div>
                <Switch 
                  checked={security.twoFactor} 
                  onCheckedChange={() => handleSecurityChange('twoFactor')}
                  className="data-[state=checked]:bg-primary dark:data-[state=checked]:bg-primary"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Smartphone className="h-4 w-4 text-muted-foreground dark:text-muted-foreground" />
                  <div>
                    <Label className="text-foreground dark:text-foreground">Biometric Login</Label>
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                      Use fingerprint or face recognition
                    </p>
                  </div>
                </div>
                <Switch 
                  checked={security.biometric} 
                  onCheckedChange={() => handleSecurityChange('biometric')}
                  className="data-[state=checked]:bg-primary dark:data-[state=checked]:bg-primary"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Shield className="h-4 w-4 text-muted-foreground dark:text-muted-foreground" />
                  <div>
                    <Label className="text-foreground dark:text-foreground">Auto Logout</Label>
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                      Automatically logout after inactivity
                    </p>
                  </div>
                </div>
                <Switch 
                  checked={security.autoLogout} 
                  onCheckedChange={() => handleSecurityChange('autoLogout')}
                  className="data-[state=checked]:bg-primary dark:data-[state=checked]:bg-primary"
                />
              </div>

              <Separator className="bg-border dark:bg-border" />

              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full border-border dark:border-border text-foreground dark:text-foreground hover:bg-accent dark:hover:bg-accent"
                >
                  Change Password
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-border dark:border-border text-foreground dark:text-foreground hover:bg-accent dark:hover:bg-accent"
                >
                  Download Data
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Danger Zone */}
        <Card className="mt-8 bg-card dark:bg-card border-red-200 dark:border-red-800">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-red-600 dark:text-red-400">
              <Trash2 className="h-5 w-5" />
              <span>Danger Zone</span>
            </CardTitle>
            <CardDescription className="text-muted-foreground dark:text-muted-foreground">
              Irreversible and destructive actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-foreground dark:text-foreground font-medium">Delete Account</h3>
                <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                  Permanently delete your account and all associated data
                </p>
              </div>
              <Button 
                variant="destructive" 
                className="bg-red-600 dark:bg-red-600 hover:bg-red-700 dark:hover:bg-red-700"
              >
                Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
