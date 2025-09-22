"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Calculator, Receipt, Users, DollarSign } from "lucide-react"

interface Friend {
  id: string
  name: string
  avatar?: string
  phone: string
}

interface ExpenseFormProps {
  onClose?: () => void
  onSubmit?: (expense: any) => void
}

export function ExpenseForm({ onClose, onSubmit }: ExpenseFormProps) {
  const [step, setStep] = useState(1)
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    description: "",
    category: "",
    participants: [] as string[],
    splitType: "equal" as "equal" | "custom" | "percentage",
    customSplits: {} as Record<string, number>,
  })

  // Mock friends data
  const friends: Friend[] = [
    { id: "1", name: "Sarah Johnson", phone: "+256701234567" },
    { id: "2", name: "Mike Chen", phone: "+256702345678" },
    { id: "3", name: "Alex Rivera", phone: "+256703456789" },
    { id: "4", name: "Emma Wilson", phone: "+256704567890" },
    { id: "5", name: "John Doe", phone: "+256705678901" },
  ]

  const categories = ["Food & Dining", "Transportation", "Entertainment", "Shopping", "Utilities", "Travel", "Other"]

  const handleParticipantToggle = (friendId: string) => {
    setExpense((prev) => ({
      ...prev,
      participants: prev.participants.includes(friendId)
        ? prev.participants.filter((id) => id !== friendId)
        : [...prev.participants, friendId],
    }))
  }

  const handleCustomSplitChange = (friendId: string, amount: number) => {
    setExpense((prev) => ({
      ...prev,
      customSplits: {
        ...prev.customSplits,
        [friendId]: amount,
      },
    }))
  }

  const calculateSplit = () => {
    const amount = Number.parseFloat(expense.amount)
    const participantCount = expense.participants.length + 1 // +1 for current user

    if (expense.splitType === "equal") {
      return amount / participantCount
    }
    return 0
  }

  const handleSubmit = () => {
    const expenseData = {
      ...expense,
      amount: Number.parseFloat(expense.amount),
      createdAt: new Date().toISOString(),
      createdBy: "current-user",
      status: "pending",
    }

    onSubmit?.(expenseData)
    onClose?.()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4 mb-0 sm:mb-4 rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-primary" />
            Split New Bill
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>

        <CardContent className="space-y-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Bill Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Dinner at Kempinski"
                  value={expense.title}
                  onChange={(e) => setExpense((prev) => ({ ...prev, title: e.target.value }))}
                  className="rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Total Amount (UGX)</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={expense.amount}
                    onChange={(e) => setExpense((prev) => ({ ...prev, amount: e.target.value }))}
                    className="pl-10 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={expense.category}
                  onValueChange={(value) => setExpense((prev) => ({ ...prev, category: value }))}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Add details about this expense..."
                  value={expense.description}
                  onChange={(e) => setExpense((prev) => ({ ...prev, description: e.target.value }))}
                  className="rounded-xl resize-none"
                  rows={3}
                />
              </div>

              <Button
                onClick={() => setStep(2)}
                className="w-full rounded-xl"
                disabled={!expense.title || !expense.amount}
              >
                Next: Select People
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center space-y-2">
                <h3 className="font-semibold">Who was involved?</h3>
                <p className="text-sm text-muted-foreground">Select friends who shared this expense</p>
              </div>

              <div className="space-y-3">
                {friends.map((friend) => (
                  <div
                    key={friend.id}
                    className={`flex items-center justify-between p-3 rounded-xl border-2 transition-colors cursor-pointer ${
                      expense.participants.includes(friend.id)
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => handleParticipantToggle(friend.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={friend.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {friend.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{friend.name}</p>
                        <p className="text-sm text-muted-foreground">{friend.phone}</p>
                      </div>
                    </div>
                    <Checkbox
                      checked={expense.participants.includes(friend.id)}
                      onChange={() => handleParticipantToggle(friend.id)}
                    />
                  </div>
                ))}
              </div>

              {expense.participants.length > 0 && (
                <div className="bg-muted/50 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="font-medium">Selected: {expense.participants.length + 1} people</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">You</Badge>
                    {expense.participants.map((id) => {
                      const friend = friends.find((f) => f.id === id)
                      return friend ? (
                        <Badge key={id} variant="outline">
                          {friend.name.split(" ")[0]}
                        </Badge>
                      ) : null
                    })}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-xl">
                  Back
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  className="flex-1 rounded-xl"
                  disabled={expense.participants.length === 0}
                >
                  Next: Split Amount
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="text-center space-y-2">
                <h3 className="font-semibold">How to split?</h3>
                <p className="text-sm text-muted-foreground">
                  Choose how to divide UGX {Number.parseFloat(expense.amount || "0").toLocaleString()}
                </p>
              </div>

              <div className="space-y-3">
                <div
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                    expense.splitType === "equal" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => setExpense((prev) => ({ ...prev, splitType: "equal" }))}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Calculator className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">Split Equally</p>
                        <p className="text-sm text-muted-foreground">UGX {calculateSplit().toFixed(2)} per person</p>
                      </div>
                    </div>
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        expense.splitType === "equal" ? "border-primary bg-primary" : "border-border"
                      }`}
                    />
                  </div>
                </div>

                <div
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                    expense.splitType === "custom" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onClick={() => setExpense((prev) => ({ ...prev, splitType: "custom" }))}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">Custom Amounts</p>
                        <p className="text-sm text-muted-foreground">Set specific amounts for each person</p>
                      </div>
                    </div>
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        expense.splitType === "custom" ? "border-primary bg-primary" : "border-border"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {expense.splitType === "equal" && (
                <Card className="bg-muted/30">
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-3">Split Breakdown</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>You</span>
                        <span className="font-medium">UGX {calculateSplit().toFixed(2)}</span>
                      </div>
                      {expense.participants.map((id) => {
                        const friend = friends.find((f) => f.id === id)
                        return friend ? (
                          <div key={id} className="flex justify-between">
                            <span>{friend.name.split(" ")[0]}</span>
                            <span className="font-medium">UGX {calculateSplit().toFixed(2)}</span>
                          </div>
                        ) : null
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1 rounded-xl">
                  Back
                </Button>
                <Button onClick={handleSubmit} className="flex-1 rounded-xl">
                  Create Bill
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
