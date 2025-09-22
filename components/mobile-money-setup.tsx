"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Smartphone, Shield, CheckCircle, AlertCircle, X, Loader2 } from "lucide-react"

interface MobileMoneyAccount {
  id: string
  provider: "airtel" | "mtn"
  phoneNumber: string
  accountName: string
  status: "active" | "pending" | "failed"
  isDefault: boolean
  balance?: number
  lastUsed?: string
}

interface MobileMoneySetupProps {
  onClose?: () => void
  onAccountAdded?: (account: MobileMoneyAccount) => void
}

export function MobileMoneySetup({ onClose, onAccountAdded }: MobileMoneySetupProps) {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [newAccount, setNewAccount] = useState({
    provider: "" as "airtel" | "mtn" | "",
    phoneNumber: "",
    pin: "",
    confirmPin: "",
  })

  // Mock existing accounts
  const [accounts, setAccounts] = useState<MobileMoneyAccount[]>([
    {
      id: "1",
      provider: "airtel",
      phoneNumber: "+256701234567",
      accountName: "John Doe",
      status: "active",
      isDefault: true,
      balance: 125000,
      lastUsed: "2 hours ago",
    },
    {
      id: "2",
      provider: "mtn",
      phoneNumber: "+256781234567",
      accountName: "John Doe",
      status: "pending",
      isDefault: false,
    },
  ])

  const providers = [
    {
      id: "airtel",
      name: "Airtel Money",
      color: "bg-red-500",
      icon: "📱",
      description: "Fast and secure payments with Airtel Money",
    },
    {
      id: "mtn",
      name: "MTN MoMo",
      color: "bg-yellow-500",
      icon: "💳",
      description: "Mobile payments made easy with MTN MoMo",
    },
  ]

  const handleProviderSelect = (provider: "airtel" | "mtn") => {
    setNewAccount((prev) => ({ ...prev, provider }))
    setStep(2)
  }

  const handlePhoneSubmit = () => {
    if (newAccount.phoneNumber && newAccount.pin && newAccount.pin === newAccount.confirmPin) {
      setStep(3)
      simulateVerification()
    }
  }

  const simulateVerification = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000))

    const account: MobileMoneyAccount = {
      id: Date.now().toString(),
      provider: newAccount.provider as "airtel" | "mtn",
      phoneNumber: newAccount.phoneNumber,
      accountName: "John Doe", // Would come from API
      status: "active",
      isDefault: accounts.length === 0,
      balance: Math.floor(Math.random() * 500000) + 50000,
    }

    setAccounts((prev) => [...prev, account])
    onAccountAdded?.(account)
    setIsLoading(false)
    setStep(4)
  }

  const handleSetDefault = (accountId: string) => {
    setAccounts((prev) =>
      prev.map((acc) => ({
        ...acc,
        isDefault: acc.id === accountId,
      })),
    )
  }

  const handleRemoveAccount = (accountId: string) => {
    setAccounts((prev) => prev.filter((acc) => acc.id !== accountId))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-red-100 text-red-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "pending":
        return <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />
      default:
        return <AlertCircle className="w-4 h-4 text-red-500" />
    }
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-primary" />
              Mobile Money Setup
            </DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <Tabs defaultValue="accounts" className="w-full">
          <TabsList className="grid w-full grid-cols-2 rounded-xl">
            <TabsTrigger value="accounts" className="rounded-xl">
              My Accounts
            </TabsTrigger>
            <TabsTrigger value="add" className="rounded-xl">
              Add Account
            </TabsTrigger>
          </TabsList>

          <TabsContent value="accounts" className="space-y-4 mt-4">
            {accounts.length === 0 ? (
              <Card>
                <CardContent className="p-6 text-center">
                  <Smartphone className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">No accounts connected</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Add your first mobile money account to start making payments
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {accounts.map((account) => (
                  <Card key={account.id} className="relative">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              account.provider === "airtel" ? "bg-red-500" : "bg-yellow-500"
                            }`}
                          >
                            <Smartphone className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">
                                {account.provider === "airtel" ? "Airtel Money" : "MTN MoMo"}
                              </h3>
                              {getStatusIcon(account.status)}
                            </div>
                            <p className="text-sm text-muted-foreground">{account.phoneNumber}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveAccount(account.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-4">
                          <Badge className={`${getStatusColor(account.status)} border-0`}>{account.status}</Badge>
                          {account.isDefault && (
                            <Badge variant="outline" className="border-primary text-primary">
                              Default
                            </Badge>
                          )}
                        </div>
                        {account.balance && (
                          <div className="text-right">
                            <p className="font-semibold">UGX {account.balance.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">Available</p>
                          </div>
                        )}
                      </div>

                      {account.status === "active" && !account.isDefault && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleSetDefault(account.id)}
                          className="w-full rounded-xl"
                        >
                          Set as Default
                        </Button>
                      )}

                      {account.lastUsed && (
                        <p className="text-xs text-muted-foreground mt-2">Last used: {account.lastUsed}</p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="add" className="space-y-4 mt-4">
            {step === 1 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <h3 className="font-semibold">Choose Your Provider</h3>
                  <p className="text-sm text-muted-foreground">Select your mobile money service provider</p>
                </div>

                <div className="space-y-3">
                  {providers.map((provider) => (
                    <Card
                      key={provider.id}
                      className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-primary/50"
                      onClick={() => handleProviderSelect(provider.id as "airtel" | "mtn")}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${provider.color}`}>
                            <Smartphone className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold">{provider.name}</h3>
                            <p className="text-sm text-muted-foreground">{provider.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <div
                    className={`w-16 h-16 rounded-lg flex items-center justify-center mx-auto ${
                      newAccount.provider === "airtel" ? "bg-red-500" : "bg-yellow-500"
                    }`}
                  >
                    <Smartphone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold">
                    Connect {newAccount.provider === "airtel" ? "Airtel Money" : "MTN MoMo"}
                  </h3>
                  <p className="text-sm text-muted-foreground">Enter your mobile money details</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+256701234567"
                      value={newAccount.phoneNumber}
                      onChange={(e) => setNewAccount((prev) => ({ ...prev, phoneNumber: e.target.value }))}
                      className="rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pin">Mobile Money PIN</Label>
                    <Input
                      id="pin"
                      type="password"
                      placeholder="Enter your PIN"
                      value={newAccount.pin}
                      onChange={(e) => setNewAccount((prev) => ({ ...prev, pin: e.target.value }))}
                      className="rounded-xl"
                      maxLength={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-pin">Confirm PIN</Label>
                    <Input
                      id="confirm-pin"
                      type="password"
                      placeholder="Confirm your PIN"
                      value={newAccount.confirmPin}
                      onChange={(e) => setNewAccount((prev) => ({ ...prev, confirmPin: e.target.value }))}
                      className="rounded-xl"
                      maxLength={4}
                    />
                  </div>

                  <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-xl">
                    <Shield className="w-5 h-5 text-blue-500 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-blue-900">Your data is secure</p>
                      <p className="text-blue-700">We use bank-level encryption to protect your information</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-xl">
                      Back
                    </Button>
                    <Button
                      onClick={handlePhoneSubmit}
                      className="flex-1 rounded-xl"
                      disabled={!newAccount.phoneNumber || !newAccount.pin || newAccount.pin !== newAccount.confirmPin}
                    >
                      Connect Account
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <Loader2 className="w-8 h-8 text-primary animate-spin" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Verifying Account</h3>
                    <p className="text-sm text-muted-foreground">
                      Please wait while we verify your mobile money account
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Validating phone number</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Connecting to {newAccount.provider === "airtel" ? "Airtel Money" : "MTN MoMo"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-4 h-4 rounded-full border-2 border-muted" />
                      <span>Fetching account details</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Account Connected!</h3>
                    <p className="text-sm text-muted-foreground">
                      Your {newAccount.provider === "airtel" ? "Airtel Money" : "MTN MoMo"} account has been
                      successfully connected
                    </p>
                  </div>
                  <Card className="bg-muted/30">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            newAccount.provider === "airtel" ? "bg-red-500" : "bg-yellow-500"
                          }`}
                        >
                          <Smartphone className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {newAccount.provider === "airtel" ? "Airtel Money" : "MTN MoMo"}
                          </p>
                          <p className="text-sm text-muted-foreground">{newAccount.phoneNumber}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Button onClick={onClose} className="w-full rounded-xl">
                    Start Using SplitMoMo
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
