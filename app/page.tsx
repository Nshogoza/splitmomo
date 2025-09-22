"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Plus,
  Users,
  Receipt,
  Smartphone,
  ArrowUpRight,
  ArrowDownLeft,
  Bell,
  Settings,
  CreditCard,
  Wallet,
  Activity,
} from "lucide-react"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { FriendsList } from "@/components/friends-list"
import { MobileMoneySetup } from "@/components/mobile-money-setup"
import { PaymentFlow } from "@/components/payment-flow"
import { NotificationsPanel } from "@/components/notifications-panel"
import { SocialFeed } from "@/components/social-feed"

export default function Dashboard() {
  const [balance] = useState(125.5)
  const [showExpenseForm, setShowExpenseForm] = useState(false)
  const [showMobileMoneySetup, setShowMobileMoneySetup] = useState(false)
  const [showPaymentFlow, setShowPaymentFlow] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [activeTab, setActiveTab] = useState("home")
  const [unreadNotifications] = useState(3)

  const recentTransactions = [
    {
      id: 1,
      type: "split",
      description: "Dinner at Kempinski",
      amount: -45.0,
      participants: ["John", "Sarah", "Mike"],
      status: "pending",
      date: "2 hours ago",
    },
    {
      id: 2,
      type: "received",
      description: "Coffee payment from Sarah",
      amount: 12.5,
      status: "completed",
      date: "1 day ago",
    },
    {
      id: 3,
      type: "split",
      description: "Uber ride",
      amount: -18.0,
      participants: ["Alex", "Emma"],
      status: "completed",
      date: "2 days ago",
    },
  ]

  const quickActions = [
    {
      icon: Plus,
      label: "Split Bill",
      color: "bg-primary text-primary-foreground",
      onClick: () => setShowExpenseForm(true),
    },
    {
      icon: Users,
      label: "Add Friends",
      color: "bg-secondary text-secondary-foreground",
      onClick: () => setActiveTab("friends"),
    },
    {
      icon: Receipt,
      label: "View Bills",
      color: "bg-muted text-muted-foreground",
      onClick: () => setActiveTab("bills"),
    },
    {
      icon: Smartphone,
      label: "Mobile Money",
      color: "bg-accent text-accent-foreground",
      onClick: () => setActiveTab("payments"),
    },
  ]

  const handleExpenseSubmit = (expenseData: any) => {
    console.log("New expense:", expenseData)
    // Here you would typically save to a database or state management
  }

  const handleMobileMoneyConnect = () => {
    setShowMobileMoneySetup(true)
  }

  const handlePaymentComplete = (paymentData: any) => {
    console.log("Payment completed:", paymentData)
    // Update transaction status, refresh balance, etc.
  }

  if (activeTab === "social") {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => setActiveTab("home")}>
                <ArrowDownLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold text-foreground">Social Feed</h1>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setShowNotifications(true)}>
              <Bell className="w-5 h-5" />
              {unreadNotifications > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-secondary text-secondary-foreground text-xs">
                  {unreadNotifications}
                </Badge>
              )}
            </Button>
          </div>
        </header>

        <main className="p-4">
          <SocialFeed />
        </main>

        {showNotifications && <NotificationsPanel onClose={() => setShowNotifications(false)} />}
      </div>
    )
  }

  if (activeTab === "payments") {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => setActiveTab("home")}>
                <ArrowDownLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold text-foreground">Mobile Money</h1>
            </div>
            <Button onClick={() => setShowMobileMoneySetup(true)} size="sm" className="rounded-full">
              <Plus className="w-4 h-4 mr-1" />
              Add Account
            </Button>
          </div>
        </header>

        <main className="p-4 space-y-6">
          {/* Quick Payment Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={() => setShowPaymentFlow(true)}
              className="h-20 flex-col gap-2 rounded-xl bg-primary text-primary-foreground"
            >
              <ArrowUpRight className="w-6 h-6" />
              <span className="text-sm font-medium">Send Money</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 rounded-xl border-2 bg-transparent">
              <ArrowDownLeft className="w-6 h-6" />
              <span className="text-sm font-medium">Request Money</span>
            </Button>
          </div>

          {/* Connected Accounts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Connected Accounts</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary"
                  onClick={() => setShowMobileMoneySetup(true)}
                >
                  Manage
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">Airtel Money</p>
                    <p className="text-sm text-muted-foreground">+256701234567</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">UGX 125,000</p>
                  <Badge className="bg-green-100 text-green-800 text-xs">Active</Badge>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">MTN MoMo</p>
                    <p className="text-sm text-muted-foreground">+256781234567</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">UGX 89,000</p>
                  <Badge className="bg-green-100 text-green-800 text-xs">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { type: "sent", description: "Payment to Sarah", amount: -45.0, time: "2 hours ago" },
                { type: "received", description: "From Mike Chen", amount: 23.5, time: "1 day ago" },
                { type: "sent", description: "Uber payment", amount: -18.0, time: "2 days ago" },
              ].map((transaction, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        transaction.type === "received" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                      }`}
                    >
                      {transaction.type === "received" ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{transaction.description}</p>
                      <p className="text-xs text-muted-foreground">{transaction.time}</p>
                    </div>
                  </div>
                  <p className={`font-semibold ${transaction.amount > 0 ? "text-green-600" : "text-red-600"}`}>
                    {transaction.amount > 0 ? "+" : ""}UGX {Math.abs(transaction.amount).toFixed(2)}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </main>

        {showMobileMoneySetup && <MobileMoneySetup onClose={() => setShowMobileMoneySetup(false)} />}

        {showPaymentFlow && (
          <PaymentFlow onClose={() => setShowPaymentFlow(false)} onPaymentComplete={handlePaymentComplete} />
        )}
      </div>
    )
  }

  if (activeTab === "friends") {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => setActiveTab("home")}>
                <ArrowDownLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold text-foreground">Friends & Groups</h1>
            </div>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </header>

        <main className="p-4">
          <FriendsList />
        </main>

        {showExpenseForm && <ExpenseForm onClose={() => setShowExpenseForm(false)} onSubmit={handleExpenseSubmit} />}
      </div>
    )
  }

  if (activeTab === "bills") {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => setActiveTab("home")}>
                <ArrowDownLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold text-foreground">All Bills</h1>
            </div>
            <Button onClick={() => setShowExpenseForm(true)} size="sm" className="rounded-full">
              <Plus className="w-4 h-4 mr-1" />
              New Bill
            </Button>
          </div>
        </header>

        <main className="p-4">
          <ExpenseList />
        </main>

        {showExpenseForm && <ExpenseForm onClose={() => setShowExpenseForm(false)} onSubmit={handleExpenseSubmit} />}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">SplitMoMo</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative" onClick={() => setShowNotifications(true)}>
              <Bell className="w-5 h-5" />
              {unreadNotifications > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-secondary text-secondary-foreground text-xs">
                  {unreadNotifications}
                </Badge>
              )}
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="p-4 space-y-6">
        {/* Balance Card */}
        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">Your Balance</p>
              <p className="text-3xl font-bold text-foreground">UGX {balance.toLocaleString()}</p>
              <div className="flex justify-center gap-4 mt-4">
                <Button size="sm" className="rounded-full">
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                  Send
                </Button>
                <Button size="sm" variant="outline" className="rounded-full bg-transparent">
                  <ArrowDownLeft className="w-4 h-4 mr-1" />
                  Request
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className={`h-20 flex-col gap-2 rounded-xl border-2 hover:scale-105 transition-transform ${action.color}`}
              onClick={action.onClick}
            >
              <action.icon className="w-6 h-6" />
              <span className="text-sm font-medium">{action.label}</span>
            </Button>
          ))}
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Recent Activity</span>
              <Button variant="ghost" size="sm" className="text-primary" onClick={() => setActiveTab("bills")}>
                View All
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === "received" ? "bg-green-100 text-green-600" : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {transaction.type === "received" ? (
                      <ArrowDownLeft className="w-5 h-5" />
                    ) : (
                      <Receipt className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{transaction.description}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-muted-foreground">{transaction.date}</p>
                      {transaction.participants && (
                        <div className="flex -space-x-1">
                          {transaction.participants.slice(0, 3).map((participant, idx) => (
                            <Avatar key={idx} className="w-5 h-5 border border-background">
                              <AvatarFallback className="text-xs">{participant.charAt(0)}</AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${transaction.amount > 0 ? "text-green-600" : "text-foreground"}`}>
                    {transaction.amount > 0 ? "+" : ""}UGX {Math.abs(transaction.amount).toFixed(2)}
                  </p>
                  <Badge variant={transaction.status === "completed" ? "default" : "secondary"} className="text-xs">
                    {transaction.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Social Activity Teaser */}
        <Card className="border-dashed border-2 border-blue-300 bg-blue-50/30">
          <CardContent className="p-6 text-center space-y-3">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold">See What Friends Are Up To</h3>
            <p className="text-sm text-muted-foreground">
              Check out recent activities and achievements from your friends
            </p>
            <Button className="rounded-full" onClick={() => setActiveTab("social")}>
              View Social Feed
            </Button>
          </CardContent>
        </Card>

        {/* Mobile Money Integration */}
        <Card className="border-dashed border-2 border-primary/30">
          <CardContent className="p-6 text-center space-y-3">
            <div className="flex justify-center gap-4">
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="font-semibold">Connect Mobile Money</h3>
            <p className="text-sm text-muted-foreground">
              Link your Airtel Money or MTN MoMo account for seamless payments
            </p>
            <Button className="rounded-full" onClick={handleMobileMoneyConnect}>
              Connect Now
            </Button>
          </CardContent>
        </Card>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="flex items-center justify-around p-4">
          <Button
            variant="ghost"
            size="sm"
            className={`flex-col gap-1 ${activeTab === "home" ? "text-primary" : ""}`}
            onClick={() => setActiveTab("home")}
          >
            <Wallet className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`flex-col gap-1 ${activeTab === "bills" ? "text-primary" : ""}`}
            onClick={() => setActiveTab("bills")}
          >
            <Receipt className="w-5 h-5" />
            <span className="text-xs">Bills</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`flex-col gap-1 ${activeTab === "friends" ? "text-primary" : ""}`}
            onClick={() => setActiveTab("friends")}
          >
            <Users className="w-5 h-5" />
            <span className="text-xs">Friends</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`flex-col gap-1 ${activeTab === "payments" ? "text-primary" : ""}`}
            onClick={() => setActiveTab("payments")}
          >
            <CreditCard className="w-5 h-5" />
            <span className="text-xs">Payments</span>
          </Button>
        </div>
      </nav>

      {/* Bottom padding to account for fixed navigation */}
      <div className="h-20" />

      {/* Modals */}
      {showExpenseForm && <ExpenseForm onClose={() => setShowExpenseForm(false)} onSubmit={handleExpenseSubmit} />}
      {showMobileMoneySetup && <MobileMoneySetup onClose={() => setShowMobileMoneySetup(false)} />}
      {showNotifications && <NotificationsPanel onClose={() => setShowNotifications(false)} />}
    </div>
  )
}
