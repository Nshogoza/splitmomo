"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Smartphone, CreditCard, CheckCircle, X, Loader2, Shield } from "lucide-react"

interface PaymentFlowProps {
  expense?: {
    id: string
    title: string
    amount: number
    recipient: string
    recipientPhone: string
  }
  onClose?: () => void
  onPaymentComplete?: (paymentData: any) => void
}

export function PaymentFlow({ expense, onClose, onPaymentComplete }: PaymentFlowProps) {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedAccount, setSelectedAccount] = useState("")
  const [paymentPin, setPaymentPin] = useState("")

  // Mock mobile money accounts
  const accounts = [
    {
      id: "1",
      provider: "airtel",
      name: "Airtel Money",
      phoneNumber: "+256701234567",
      balance: 125000,
      isDefault: true,
    },
    {
      id: "2",
      provider: "mtn",
      name: "MTN MoMo",
      phoneNumber: "+256781234567",
      balance: 89000,
      isDefault: false,
    },
  ]

  const defaultExpense = {
    id: "1",
    title: "Dinner at Kempinski",
    amount: 45.0,
    recipient: "Sarah Johnson",
    recipientPhone: "+256701234567",
  }

  const currentExpense = expense || defaultExpense

  const handleAccountSelect = (accountId: string) => {
    setSelectedAccount(accountId)
    setStep(2)
  }

  const handlePaymentSubmit = async () => {
    if (!paymentPin) return

    setIsLoading(true)
    setStep(3)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 3000))

    const paymentData = {
      expenseId: currentExpense.id,
      amount: currentExpense.amount,
      accountId: selectedAccount,
      recipient: currentExpense.recipient,
      recipientPhone: currentExpense.recipientPhone,
      timestamp: new Date().toISOString(),
      status: "completed",
    }

    onPaymentComplete?.(paymentData)
    setIsLoading(false)
    setStep(4)
  }

  const selectedAccountData = accounts.find((acc) => acc.id === selectedAccount)

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              Send Payment
            </DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Payment Summary */}
          <Card className="bg-muted/30">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Paying for</span>
                  <span className="font-medium">{currentExpense.title}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Amount</span>
                  <span className="font-bold text-lg">UGX {currentExpense.amount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">To</span>
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className="text-xs">
                        {currentExpense.recipient
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{currentExpense.recipient}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {step === 1 && (
            <div className="space-y-4">
              <div className="text-center space-y-2">
                <h3 className="font-semibold">Choose Payment Method</h3>
                <p className="text-sm text-muted-foreground">Select which mobile money account to use</p>
              </div>

              <div className="space-y-3">
                {accounts.map((account) => (
                  <Card
                    key={account.id}
                    className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-primary/50"
                    onClick={() => handleAccountSelect(account.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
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
                              <h3 className="font-semibold">{account.name}</h3>
                              {account.isDefault && (
                                <Badge variant="outline" className="border-primary text-primary text-xs">
                                  Default
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{account.phoneNumber}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">UGX {account.balance.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Available</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {step === 2 && selectedAccountData && (
            <div className="space-y-4">
              <div className="text-center space-y-2">
                <div
                  className={`w-16 h-16 rounded-lg flex items-center justify-center mx-auto ${
                    selectedAccountData.provider === "airtel" ? "bg-red-500" : "bg-yellow-500"
                  }`}
                >
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold">Confirm Payment</h3>
                <p className="text-sm text-muted-foreground">
                  Enter your {selectedAccountData.name} PIN to complete the payment
                </p>
              </div>

              <Card className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">From</span>
                    <span className="font-medium">{selectedAccountData.name}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Balance</span>
                    <span className="font-medium">UGX {selectedAccountData.balance.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">After payment</span>
                    <span className="font-medium">
                      UGX {(selectedAccountData.balance - currentExpense.amount).toLocaleString()}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-2">
                <Label htmlFor="payment-pin">Mobile Money PIN</Label>
                <Input
                  id="payment-pin"
                  type="password"
                  placeholder="Enter your PIN"
                  value={paymentPin}
                  onChange={(e) => setPaymentPin(e.target.value)}
                  className="rounded-xl text-center text-lg tracking-widest"
                  maxLength={4}
                />
              </div>

              <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-xl">
                <Shield className="w-5 h-5 text-blue-500 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-blue-900">Secure Transaction</p>
                  <p className="text-blue-700">Your PIN is encrypted and never stored on our servers</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-xl">
                  Back
                </Button>
                <Button onClick={handlePaymentSubmit} className="flex-1 rounded-xl" disabled={paymentPin.length !== 4}>
                  Pay UGX {currentExpense.amount.toFixed(2)}
                </Button>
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
                  <h3 className="font-semibold">Processing Payment</h3>
                  <p className="text-sm text-muted-foreground">Please wait while we process your payment</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Validating PIN</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing with {selectedAccountData?.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-4 h-4 rounded-full border-2 border-muted" />
                    <span>Sending to {currentExpense.recipient}</span>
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
                  <h3 className="font-semibold">Payment Successful!</h3>
                  <p className="text-sm text-muted-foreground">Your payment has been sent successfully</p>
                </div>
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Amount Paid</span>
                        <span className="font-bold">UGX {currentExpense.amount.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">To</span>
                        <span className="font-medium">{currentExpense.recipient}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Transaction ID</span>
                        <span className="font-mono text-xs">TXN{Date.now()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Button onClick={onClose} className="w-full rounded-xl">
                  Done
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
