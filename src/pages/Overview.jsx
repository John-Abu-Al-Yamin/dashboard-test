import { useState } from "react";
import { Bell, EyeOff, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ModalAddAccount from "@/_components/Overview/ModalAddAccount";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Apple, CreditCard, Facebook, ShoppingBag } from "lucide-react";
import { useTranslation } from 'react-i18next';

const Overview = () => {
  const [isHidden, setIsHidden] = useState(false);
  const { t } = useTranslation();

  const transactions = [
    {
      id: 1,
      name: "Apple Store",
      date: "10 Sep 2023 at 3:12 PM",
      amount: -2456.67,
      icon: <Apple size={18} className="text-red-500" />,
    },
    {
      id: 2,
      name: "Stripe Payment",
      date: "09 Sep 2023 at 2:10 PM",
      amount: 346.0,
      icon: <CreditCard size={18} className="text-blue-500" />,
    },
    {
      id: 3,
      name: "Meta Subscription",
      date: "07 Sep 2023 at 10:02 AM",
      amount: -179.88,
      icon: <Facebook size={18} className="text-indigo-500" />,
    },
    {
      id: 4,
      name: "Gumroad Payment",
      date: "05 Sep 2023 at 4:45 PM",
      amount: 1250.0,
      icon: <ShoppingBag size={18} className="text-green-500" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background dark:bg-background p-4 md:p-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-yellow-400 to-yellow-500 p-6 shadow-lg">
        {/* أيقونات التنبيه والأفاتار */}
        <div className="flex gap-x-4 justify-end mb-4">
          <Button
            size="icon"
            variant="ghost"
            className="h-10 w-10 rounded-full bg-white/90 hover:bg-white"
          >
            <Bell className="h-5 w-5 text-gray-700" />
          </Button>
          <Avatar className="h-10 w-10 border-2 border-white">
            <AvatarImage src="/professional-man.jpg" />
            <AvatarFallback className="bg-gray-200 text-gray-700">
              W
            </AvatarFallback>
          </Avatar>
        </div>

        {/* عنوان الترحيب */}
        <div className={``}>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {t('overview.welcome')}
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {t('overview.welcome')} Wilson!
          </h2>
        </div>

        {/* Financial Stats */}
        <div className="mb-4 grid gap-6 md:grid-cols-2 mt-6">
          <div>
            <p className="mb-1 text-sm font-medium text-gray-700">
              Total holding
            </p>
            <p className="text-3xl font-bold text-gray-900 md:text-4xl">
              {isHidden ? "••••••••" : "$547,197.72"}
            </p>
          </div>
          <div>
            <p className="mb-1 text-sm font-medium text-gray-700">
              Borrowed funds
            </p>
            <p className="text-3xl font-bold text-gray-900 md:text-4xl">
              {isHidden ? "••••••••" : "$23,456.00"}
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsHidden(!isHidden)}
            className="h-9 gap-2 bg-yellow-600/20 text-gray-800 hover:bg-yellow-600/30"
          >
            {isHidden ? (
              <Eye className="h-4 w-4" />
            ) : (
              <EyeOff className="h-4 w-4" />
            )}
{isHidden ? t('overview.showBalance') : t('overview.hideBalance')}
          </Button>

          <ModalAddAccount />
        </div>
      </div>

      {/* Accordion Section */}
      <Accordion type="single" collapsible className="space-y-3 mt-4">
        {/* Accounts Section */}
        <AccordionItem
          value="accounts"
          className="rounded-2xl bg-orange-200 text-orange-900"
        >
          <AccordionTrigger className="p-5 text-lg font-semibold hover:bg-orange-300 hover:no-underline rounded-2xl transition-colors">
            {t('overview.accountsAndCards')}
          </AccordionTrigger>
          <AccordionContent className="p-4 bg-orange-200 rounded-b-2xl">
            <p className="text-gray-800">
              {t('overview.accountsDescription')}
            </p>
          </AccordionContent>
        </AccordionItem>

        {/* Spending Section */}
        <AccordionItem
          value="spending"
          className="rounded-2xl bg-orange-200 text-orange-900"
        >
          <AccordionTrigger className="p-5 text-lg font-semibold hover:bg-orange-300 hover:no-underline rounded-2xl transition-colors">
            {t('overview.yourSpending')}
          </AccordionTrigger>
          <AccordionContent className="p-4 bg-orange-200 rounded-b-2xl">
            <p className="text-gray-800">
              {t('overview.spendingDescription')}
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Transactions */}
      <div className="rounded-2xl bg-card dark:bg-card mt-6">
        <div className="mb-4 flex items-center gap-x-2">
          <h3 className="text-2xl font-bold text-foreground dark:text-foreground">{t('overview.transactions')}</h3>
          <span className="rounded-full bg-muted dark:bg-muted px-2.5 py-0.5 text-sm font-medium text-muted-foreground dark:text-muted-foreground">
            120
          </span>
        </div>

        <div className="space-y-2">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex w-full items-center gap-6 rounded-xl p-4 transition-colors hover:bg-yellow-50 dark:hover:bg-yellow-900/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 text-2xl flex-shrink-0">
                {transaction.icon}
              </div>

              <div className="flex flex-col w-full">
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-gray-900 dark:text-gray-100">
                    {transaction.name}
                  </p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {isHidden
                      ? "•••••••"
                      : `${transaction.amount > 0 ? "+" : ""}$${Math.abs(
                          transaction.amount
                        ).toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}`}
                  </p>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;
