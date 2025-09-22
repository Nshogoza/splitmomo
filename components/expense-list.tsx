"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Receipt, Search, Clock, CheckCircle, AlertCircle, Users } from "lucide-react"

interface Expense {
  id: string
  title: string
  amount: number
  description: string
  category: string
  participants: string[]
  status: "pending" | "completed" | "overdue"
  createdAt: string
  createdBy: string
  splitType: "equal" | "custom"
}

export function ExpenseList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterCategory, setFilterCategory] = useState("all")

  // Mock expenses data
  const expenses: Expense[] = [
    {
      id: "1",
      title: "Dinner at Kempinski",
      amount: 180.0,
      description: "Team dinner after project completion",
      category: "Food & Dining",
      participants: ["1", "2", "3"],
      status: "pending",
      createdAt: "2024-01-15T18:30:00Z",
      createdBy: "current-user",
      splitType: "equal",
    },
    {
      id: "2",
      title: "Uber to Airport",
      amount: 45.0,
      description: "Shared ride to Entebbe Airport",
      category: "Transportation",
      participants: ["2"],
      status: "completed",
      createdAt: "2024-01-14T08:15:00Z",
      createdBy: "current-user",
      splitType: "equal",
    },
    {
      id: "3",
      title: "Movie Tickets",
      amount: 60.0,
      description: "Watched the new Marvel movie",
      category: "Entertainment",
      participants: ["1", "4"],
      status: "overdue",
      createdAt: "2024-01-12T19:45:00Z",
      createdBy: "1",
      splitType: "equal",
    },
    {
      id: "4",
      title: "Grocery Shopping",
      amount: 120.0,
      description: "Weekly groceries for the house",
      category: "Shopping",
      participants: ["1", "2", "3", "4"],
      status: "completed",
      createdAt: "2024-01-10T14:20:00Z",
      createdBy: "current-user",
      splitType: "equal",
    },
  ]

  const friends = [
    { id: "1", name: "Sarah Johnson" },
    { id: "2", name: "Mike Chen" },
    { id: "3", name: "Alex Rivera" },
    { id: "4", name: "Emma Wilson" },
  ]

  const categories = ["Food & Dining", "Transportation", "Entertainment", "Shopping", "Utilities", "Travel", "Other"]

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch =
      expense.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || expense.status === filterStatus
    const matchesCategory = filterCategory === "all" || expense.category === filterCategory

    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "overdue":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return <Clock className="w-4 h-4 text-yellow-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-yellow-100 text-yellow-800"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) return "Yesterday"
    if (diffDays < 7) return `${diffDays} days ago`
    return date.toLocaleDateString()
  }

  const calculateUserShare = (expense: Expense) => {
    if (expense.splitType === "equal") {
      return expense.amount / (expense.participants.length + 1)
    }
    return 0 // For custom splits, would need more data
  }

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search expenses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 rounded-xl"
            />
          </div>

          <div className="flex gap-3">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="flex-1 rounded-xl">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="flex-1 rounded-xl">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Expenses List */}
      <div className="space-y-3">
        {filteredExpenses.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Receipt className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">No expenses found</h3>
              <p className="text-sm text-muted-foreground">
                {searchTerm || filterStatus !== "all" || filterCategory !== "all"
                  ? "Try adjusting your search or filters"
                  : "Start by creating your first expense"}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredExpenses.map((expense) => (
            <Card key={expense.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{expense.title}</h3>
                      {getStatusIcon(expense.status)}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{expense.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{formatDate(expense.createdAt)}</span>
                      <span>•</span>
                      <span>{expense.category}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">UGX {expense.amount.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">
                      Your share: UGX {calculateUserShare(expense).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <div className="flex -space-x-1">
                      {expense.participants.slice(0, 3).map((participantId) => {
                        const friend = friends.find((f) => f.id === participantId)
                        return friend ? (
                          <Avatar key={participantId} className="w-6 h-6 border-2 border-background">
                            <AvatarFallback className="text-xs">
                              {friend.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                        ) : null
                      })}
                      {expense.participants.length > 3 && (
                        <div className="w-6 h-6 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                          <span className="text-xs">+{expense.participants.length - 3}</span>
                        </div>
                      )}
                    </div>
                    <span className="text-sm text-muted-foreground">{expense.participants.length + 1} people</span>
                  </div>

                  <Badge className={`${getStatusColor(expense.status)} border-0`}>{expense.status}</Badge>
                </div>

                {expense.status === "pending" && (
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" className="flex-1 rounded-xl">
                      Send Reminder
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 rounded-xl bg-transparent">
                      View Details
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
