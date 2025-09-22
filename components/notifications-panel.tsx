"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, X, Clock, DollarSign, Gift, CheckCircle, UserPlus, Receipt } from "lucide-react"

interface Notification {
  id: string
  type: "payment_request" | "payment_received" | "expense_added" | "friend_request" | "reminder" | "achievement"
  title: string
  message: string
  timestamp: string
  isRead: boolean
  actionRequired?: boolean
  data?: any
}

interface NotificationsPanelProps {
  onClose?: () => void
}

export function NotificationsPanel({ onClose }: NotificationsPanelProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "payment_request",
      title: "Payment Request",
      message: "Sarah Johnson requested UGX 45.00 for Dinner at Kempinski",
      timestamp: "2 minutes ago",
      isRead: false,
      actionRequired: true,
      data: { amount: 45.0, from: "Sarah Johnson", expenseId: "exp_1" },
    },
    {
      id: "2",
      type: "friend_request",
      title: "Friend Request",
      message: "Mike Chen wants to connect with you on SplitMoMo",
      timestamp: "1 hour ago",
      isRead: false,
      actionRequired: true,
      data: { from: "Mike Chen", userId: "user_2" },
    },
    {
      id: "3",
      type: "payment_received",
      title: "Payment Received",
      message: "You received UGX 23.50 from Alex Rivera for Coffee",
      timestamp: "3 hours ago",
      isRead: true,
      data: { amount: 23.5, from: "Alex Rivera" },
    },
    {
      id: "4",
      type: "expense_added",
      title: "New Expense",
      message: "Emma Wilson added you to 'Movie Night' expense (UGX 60.00)",
      timestamp: "1 day ago",
      isRead: true,
      data: { amount: 60.0, from: "Emma Wilson", expense: "Movie Night" },
    },
    {
      id: "5",
      type: "reminder",
      title: "Payment Reminder",
      message: "Don't forget to pay John Doe UGX 18.00 for Uber ride",
      timestamp: "2 days ago",
      isRead: false,
      actionRequired: true,
      data: { amount: 18.0, to: "John Doe", expenseId: "exp_3" },
    },
    {
      id: "6",
      type: "achievement",
      title: "Achievement Unlocked!",
      message: "You've successfully split 10 bills this month! 🎉",
      timestamp: "3 days ago",
      isRead: true,
      data: { achievement: "Bill Splitter", count: 10 },
    },
  ])

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "payment_request":
        return <DollarSign className="w-5 h-5 text-primary" />
      case "payment_received":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "expense_added":
        return <Receipt className="w-5 h-5 text-blue-500" />
      case "friend_request":
        return <UserPlus className="w-5 h-5 text-purple-500" />
      case "reminder":
        return <Clock className="w-5 h-5 text-orange-500" />
      case "achievement":
        return <Gift className="w-5 h-5 text-yellow-500" />
      default:
        return <Bell className="w-5 h-5 text-muted-foreground" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "payment_request":
        return "bg-primary/10 border-primary/20"
      case "payment_received":
        return "bg-green-50 border-green-200"
      case "expense_added":
        return "bg-blue-50 border-blue-200"
      case "friend_request":
        return "bg-purple-50 border-purple-200"
      case "reminder":
        return "bg-orange-50 border-orange-200"
      case "achievement":
        return "bg-yellow-50 border-yellow-200"
      default:
        return "bg-muted/30 border-border"
    }
  }

  const handleMarkAsRead = (notificationId: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === notificationId ? { ...notif, isRead: true } : notif)))
  }

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, isRead: true })))
  }

  const handleAcceptPaymentRequest = (notificationId: string) => {
    console.log("Accepting payment request:", notificationId)
    handleMarkAsRead(notificationId)
    // Would trigger payment flow
  }

  const handleAcceptFriendRequest = (notificationId: string) => {
    console.log("Accepting friend request:", notificationId)
    handleMarkAsRead(notificationId)
    // Would add friend to contacts
  }

  const handleDismiss = (notificationId: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== notificationId))
  }

  const unreadCount = notifications.filter((n) => !n.isRead).length
  const actionRequiredNotifications = notifications.filter((n) => n.actionRequired && !n.isRead)
  const otherNotifications = notifications.filter((n) => !n.actionRequired || n.isRead)

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              Notifications
              {unreadCount > 0 && <Badge className="bg-secondary text-secondary-foreground">{unreadCount}</Badge>}
            </DialogTitle>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <Button variant="ghost" size="sm" onClick={handleMarkAllAsRead}>
                  Mark all read
                </Button>
              )}
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-2 rounded-xl">
            <TabsTrigger value="all" className="rounded-xl">
              All ({notifications.length})
            </TabsTrigger>
            <TabsTrigger value="action" className="rounded-xl">
              Action Required ({actionRequiredNotifications.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-3 mt-4 max-h-[60vh] overflow-y-auto">
            {notifications.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">No notifications</h3>
                  <p className="text-sm text-muted-foreground">
                    You're all caught up! New notifications will appear here.
                  </p>
                </CardContent>
              </Card>
            ) : (
              notifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`${getNotificationColor(notification.type)} ${
                    !notification.isRead ? "border-l-4 border-l-primary" : ""
                  }`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1">{getNotificationIcon(notification.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="font-semibold text-sm">{notification.title}</h4>
                          <div className="flex items-center gap-1">
                            {!notification.isRead && <div className="w-2 h-2 bg-primary rounded-full" />}
                            <Button
                              variant="ghost"
                              size="icon"
                              className="w-6 h-6"
                              onClick={() => handleDismiss(notification.id)}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mb-3">{notification.timestamp}</p>

                        {notification.actionRequired && !notification.isRead && (
                          <div className="flex gap-2">
                            {notification.type === "payment_request" && (
                              <>
                                <Button
                                  size="sm"
                                  className="rounded-xl"
                                  onClick={() => handleAcceptPaymentRequest(notification.id)}
                                >
                                  Pay Now
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="rounded-xl bg-transparent"
                                  onClick={() => handleMarkAsRead(notification.id)}
                                >
                                  Later
                                </Button>
                              </>
                            )}
                            {notification.type === "friend_request" && (
                              <>
                                <Button
                                  size="sm"
                                  className="rounded-xl"
                                  onClick={() => handleAcceptFriendRequest(notification.id)}
                                >
                                  Accept
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="rounded-xl bg-transparent"
                                  onClick={() => handleDismiss(notification.id)}
                                >
                                  Decline
                                </Button>
                              </>
                            )}
                            {notification.type === "reminder" && (
                              <>
                                <Button
                                  size="sm"
                                  className="rounded-xl"
                                  onClick={() => handleAcceptPaymentRequest(notification.id)}
                                >
                                  Pay Now
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="rounded-xl bg-transparent"
                                  onClick={() => handleMarkAsRead(notification.id)}
                                >
                                  Remind Later
                                </Button>
                              </>
                            )}
                          </div>
                        )}

                        {!notification.isRead && !notification.actionRequired && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="rounded-xl p-0 h-auto text-primary"
                            onClick={() => handleMarkAsRead(notification.id)}
                          >
                            Mark as read
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="action" className="space-y-3 mt-4 max-h-[60vh] overflow-y-auto">
            {actionRequiredNotifications.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">All caught up!</h3>
                  <p className="text-sm text-muted-foreground">No actions required at the moment.</p>
                </CardContent>
              </Card>
            ) : (
              actionRequiredNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`${getNotificationColor(notification.type)} border-l-4 border-l-primary`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1">{getNotificationIcon(notification.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="font-semibold text-sm">{notification.title}</h4>
                          <Badge className="bg-orange-100 text-orange-800 text-xs">Action Required</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mb-3">{notification.timestamp}</p>

                        <div className="flex gap-2">
                          {notification.type === "payment_request" && (
                            <>
                              <Button
                                size="sm"
                                className="rounded-xl"
                                onClick={() => handleAcceptPaymentRequest(notification.id)}
                              >
                                Pay UGX {notification.data?.amount}
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="rounded-xl bg-transparent"
                                onClick={() => handleMarkAsRead(notification.id)}
                              >
                                Later
                              </Button>
                            </>
                          )}
                          {notification.type === "friend_request" && (
                            <>
                              <Button
                                size="sm"
                                className="rounded-xl"
                                onClick={() => handleAcceptFriendRequest(notification.id)}
                              >
                                Accept
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="rounded-xl bg-transparent"
                                onClick={() => handleDismiss(notification.id)}
                              >
                                Decline
                              </Button>
                            </>
                          )}
                          {notification.type === "reminder" && (
                            <>
                              <Button
                                size="sm"
                                className="rounded-xl"
                                onClick={() => handleAcceptPaymentRequest(notification.id)}
                              >
                                Pay Now
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="rounded-xl bg-transparent"
                                onClick={() => handleMarkAsRead(notification.id)}
                              >
                                Snooze
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
