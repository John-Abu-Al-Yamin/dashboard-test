import { useState } from "react";
import { Plus, CreditCard, Building2, Wallet, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from 'react-i18next';
const Accounts = () => {
  const { t } = useTranslation();
  const [accounts] = useState([
    {
      id: 1,
      name: "Main Checking Account",
      type: "checking",
      balance: 15420.50,
      currency: "USD",
      bank: "Chase Bank",
      lastActivity: "2 days ago",
      status: "active"
    },
    {
      id: 2,
      name: "Business Savings",
      type: "savings",
      balance: 85420.75,
      currency: "USD",
      bank: "Wells Fargo",
      lastActivity: "1 week ago",
      status: "active"
    },
    {
      id: 3,
      name: "Credit Card",
      type: "credit",
      balance: -2340.25,
      currency: "USD",
      bank: "American Express",
      lastActivity: "1 day ago",
      status: "active"
    },
    {
      id: 4,
      name: "Investment Portfolio",
      type: "investment",
      balance: 125430.80,
      currency: "USD",
      bank: "Fidelity",
      lastActivity: "3 days ago",
      status: "active"
    }
  ]);

  const getAccountIcon = (type) => {
    switch (type) {
      case "checking":
        return <Building2 className="h-5 w-5 text-blue-500" />;
      case "savings":
        return <Wallet className="h-5 w-5 text-green-500" />;
      case "credit":
        return <CreditCard className="h-5 w-5 text-red-500" />;
      case "investment":
        return <TrendingUp className="h-5 w-5 text-purple-500" />;
      default:
        return <Building2 className="h-5 w-5 text-gray-500" />;
    }
  };

  const getAccountTypeColor = (type) => {
    switch (type) {
      case "checking":
        return "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200";
      case "savings":
        return "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200";
      case "credit":
        return "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200";
      case "investment":
        return "bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200";
      default:
        return "bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-200";
    }
  };

  const formatBalance = (balance, currency) => {
    const isNegative = balance < 0;
    const formattedBalance = Math.abs(balance).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${isNegative ? "-" : ""}$${formattedBalance}`;
  };

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  return (
    <div className="min-h-screen bg-background dark:bg-background p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground dark:text-foreground">{t('accounts.title')}</h1>
            <p className="text-muted-foreground dark:text-muted-foreground mt-1">
              {t('accounts.manageDescription')}
            </p>
          </div>
          <Button className="bg-primary dark:bg-primary text-primary-foreground dark:text-primary-foreground hover:bg-primary/90 dark:hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
{t('accounts.addNewAccount')}
          </Button>
        </div>

        {/* Total Balance Card */}
        <Card className="bg-gradient-to-r from-blue-500 to-purple-600 border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-medium">Total Balance</p>
                <p className="text-white text-3xl font-bold">
                  {formatBalance(totalBalance, "USD")}
                </p>
              </div>
              <div className="text-white/60">
                <TrendingUp className="h-8 w-8" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Accounts Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {accounts.map((account) => (
          <Card key={account.id} className="bg-card dark:bg-card border-border dark:border-border hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {getAccountIcon(account.type)}
                  <CardTitle className="text-lg text-foreground dark:text-foreground">
                    {account.name}
                  </CardTitle>
                </div>
                <Badge className={getAccountTypeColor(account.type)}>
                  {account.type.charAt(0).toUpperCase() + account.type.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-2xl font-bold text-foreground dark:text-foreground">
                    {formatBalance(account.balance, account.currency)}
                  </p>
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                    {account.currency}
                  </p>
                </div>
                
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground dark:text-muted-foreground">Bank:</span>
                    <span className="text-foreground dark:text-foreground font-medium">
                      {account.bank}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground dark:text-muted-foreground">Last Activity:</span>
                    <span className="text-foreground dark:text-foreground font-medium">
                      {account.lastActivity}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground dark:text-muted-foreground">Status:</span>
                    <Badge variant={account.status === "active" ? "default" : "secondary"}>
                      {account.status}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Manage
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-foreground dark:text-foreground mb-4">
          Quick Actions
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-card dark:bg-card border-border dark:border-border hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <Plus className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground dark:text-foreground">Add New Account</h3>
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                    Link a new bank account or card
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card dark:bg-card border-border dark:border-border hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground dark:text-foreground">View Analytics</h3>
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                    See spending and income trends
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card dark:bg-card border-border dark:border-border hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <CreditCard className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground dark:text-foreground">Manage Cards</h3>
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                    Update card settings and limits
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Accounts;
