"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import {
  Heart,
  MessageCircle,
  Share,
  MoreHorizontal,
  DollarSign,
  Users,
  MapPin,
  Clock,
  ThumbsUp,
  Gift,
} from "lucide-react"

interface SocialActivity {
  id: string
  type: "expense_created" | "payment_completed" | "group_created" | "achievement" | "milestone"
  user: {
    id: string
    name: string
    avatar?: string
  }
  content: {
    title: string
    description: string
    amount?: number
    participants?: string[]
    location?: string
    category?: string
  }
  timestamp: string
  likes: number
  comments: number
  isLiked: boolean
  visibility: "public" | "friends" | "private"
}

export function SocialFeed() {
  const [activities, setActivities] = useState<SocialActivity[]>([
    {
      id: "1",
      type: "expense_created",
      user: {
        id: "user_1",
        name: "Sarah Johnson",
      },
      content: {
        title: "Split dinner bill",
        description: "Had an amazing dinner at Kempinski Hotel with friends!",
        amount: 180.0,
        participants: ["Mike", "Alex", "Emma"],
        location: "Kempinski Hotel",
        category: "Food & Dining",
      },
      timestamp: "2 hours ago",
      likes: 12,
      comments: 3,
      isLiked: false,
      visibility: "friends",
    },
    {
      id: "2",
      type: "achievement",
      user: {
        id: "user_2",
        name: "Mike Chen",
      },
      content: {
        title: "Bill Splitter Pro!",
        description: "Successfully split 25 bills this month! 🎉",
      },
      timestamp: "5 hours ago",
      likes: 8,
      comments: 1,
      isLiked: true,
      visibility: "public",
    },
    {
      id: "3",
      type: "group_created",
      user: {
        id: "user_3",
        name: "Alex Rivera",
      },
      content: {
        title: "Created 'Weekend Trip' group",
        description: "Planning expenses for our upcoming safari trip!",
        participants: ["Sarah", "Mike", "Emma", "John"],
      },
      timestamp: "1 day ago",
      likes: 15,
      comments: 7,
      isLiked: true,
      visibility: "friends",
    },
    {
      id: "4",
      type: "payment_completed",
      user: {
        id: "user_4",
        name: "Emma Wilson",
      },
      content: {
        title: "Paid coffee bill",
        description: "Thanks for covering coffee yesterday! ☕",
        amount: 25.5,
      },
      timestamp: "2 days ago",
      likes: 5,
      comments: 2,
      isLiked: false,
      visibility: "friends",
    },
    {
      id: "5",
      type: "milestone",
      user: {
        id: "user_5",
        name: "John Doe",
      },
      content: {
        title: "First mobile money payment!",
        description: "Just made my first payment using MTN MoMo on SplitMoMo! So convenient! 📱",
      },
      timestamp: "3 days ago",
      likes: 20,
      comments: 5,
      isLiked: true,
      visibility: "public",
    },
  ])

  const [newComment, setNewComment] = useState("")

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "expense_created":
        return <DollarSign className="w-5 h-5 text-primary" />
      case "payment_completed":
        return <ThumbsUp className="w-5 h-5 text-green-500" />
      case "group_created":
        return <Users className="w-5 h-5 text-blue-500" />
      case "achievement":
        return <Gift className="w-5 h-5 text-yellow-500" />
      case "milestone":
        return <Gift className="w-5 h-5 text-purple-500" />
      default:
        return <DollarSign className="w-5 h-5 text-muted-foreground" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case "expense_created":
        return "bg-primary/10"
      case "payment_completed":
        return "bg-green-50"
      case "group_created":
        return "bg-blue-50"
      case "achievement":
        return "bg-yellow-50"
      case "milestone":
        return "bg-purple-50"
      default:
        return "bg-muted/30"
    }
  }

  const handleLike = (activityId: string) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === activityId
          ? {
              ...activity,
              isLiked: !activity.isLiked,
              likes: activity.isLiked ? activity.likes - 1 : activity.likes + 1,
            }
          : activity,
      ),
    )
  }

  const handleComment = (activityId: string) => {
    if (!newComment.trim()) return

    // In a real app, this would add the comment to the activity
    console.log("Adding comment to", activityId, ":", newComment)
    setNewComment("")

    // Update comment count
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === activityId ? { ...activity, comments: activity.comments + 1 } : activity,
      ),
    )
  }

  return (
    <div className="space-y-4">
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-xl font-bold">Friend Activity</h2>
        <p className="text-sm text-muted-foreground">See what your friends are up to with their expenses</p>
      </div>

      {activities.map((activity) => (
        <Card key={activity.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback>
                    {activity.user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-sm">{activity.user.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{activity.timestamp}</span>
                    <Badge variant="outline" className="text-xs">
                      {activity.visibility}
                    </Badge>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>

            {/* Content */}
            <div className={`p-3 rounded-lg ${getActivityColor(activity.type)} mb-3`}>
              <div className="flex items-start gap-3">
                <div className="mt-1">{getActivityIcon(activity.type)}</div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm mb-1">{activity.content.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{activity.content.description}</p>

                  {/* Activity Details */}
                  <div className="space-y-2">
                    {activity.content.amount && (
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-primary" />
                        <span className="font-semibold">UGX {activity.content.amount.toFixed(2)}</span>
                        {activity.content.participants && (
                          <span className="text-muted-foreground">
                            split with {activity.content.participants.length} people
                          </span>
                        )}
                      </div>
                    )}

                    {activity.content.location && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        <span>{activity.content.location}</span>
                      </div>
                    )}

                    {activity.content.participants && !activity.content.amount && (
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-blue-500" />
                        <div className="flex -space-x-1">
                          {activity.content.participants.slice(0, 3).map((participant, idx) => (
                            <Avatar key={idx} className="w-5 h-5 border border-background">
                              <AvatarFallback className="text-xs">{participant.charAt(0)}</AvatarFallback>
                            </Avatar>
                          ))}
                          {activity.content.participants.length > 3 && (
                            <div className="w-5 h-5 rounded-full bg-muted border border-background flex items-center justify-center">
                              <span className="text-xs">+{activity.content.participants.length - 3}</span>
                            </div>
                          )}
                        </div>
                        <span className="text-muted-foreground">{activity.content.participants.length} members</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`gap-2 ${activity.isLiked ? "text-red-500" : ""}`}
                  onClick={() => handleLike(activity.id)}
                >
                  <Heart className={`w-4 h-4 ${activity.isLiked ? "fill-current" : ""}`} />
                  <span>{activity.likes}</span>
                </Button>

                <Button variant="ghost" size="sm" className="gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>{activity.comments}</span>
                </Button>

                <Button variant="ghost" size="sm" className="gap-2">
                  <Share className="w-4 h-4" />
                  <span>Share</span>
                </Button>
              </div>

              <Badge variant="outline" className="text-xs">
                {activity.content.category || activity.type.replace("_", " ")}
              </Badge>
            </div>

            {/* Comment Input */}
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="text-xs">You</AvatarFallback>
              </Avatar>
              <div className="flex-1 flex gap-2">
                <Input
                  placeholder="Write a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="rounded-full text-sm"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleComment(activity.id)
                    }
                  }}
                />
                <Button
                  size="sm"
                  className="rounded-full"
                  onClick={() => handleComment(activity.id)}
                  disabled={!newComment.trim()}
                >
                  Post
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Load More */}
      <Card className="border-dashed">
        <CardContent className="p-6 text-center">
          <Button variant="outline" className="rounded-full bg-transparent">
            Load More Activities
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
