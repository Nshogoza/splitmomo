"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Plus,
  Users,
  Phone,
  Mail,
  MoreVertical,
  UserPlus,
  MessageCircle,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

interface Friend {
  id: string
  name: string
  phone: string
  email?: string
  avatar?: string
  status: "active" | "pending" | "blocked"
  balance: number // positive = they owe you, negative = you owe them
  lastActivity: string
  totalExpenses: number
  joinedDate: string
}

interface Group {
  id: string
  name: string
  description: string
  members: string[]
  totalExpenses: number
  createdBy: string
  createdAt: string
  avatar?: string
}

export function FriendsList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddFriend, setShowAddFriend] = useState(false)
  const [showCreateGroup, setShowCreateGroup] = useState(false)
  const [newFriend, setNewFriend] = useState({ name: "", phone: "", email: "" })
  const [newGroup, setNewGroup] = useState({ name: "", description: "", members: [] as string[] })

  // Mock friends data
  const friends: Friend[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      phone: "+256701234567",
      email: "sarah@example.com",
      status: "active",
      balance: 45.5,
      lastActivity: "2 hours ago",
      totalExpenses: 12,
      joinedDate: "2024-01-01",
    },
    {
      id: "2",
      name: "Mike Chen",
      phone: "+256702345678",
      email: "mike@example.com",
      status: "active",
      balance: -23.0,
      lastActivity: "1 day ago",
      totalExpenses: 8,
      joinedDate: "2024-01-05",
    },
    {
      id: "3",
      name: "Alex Rivera",
      phone: "+256703456789",
      status: "pending",
      balance: 0,
      lastActivity: "Never",
      totalExpenses: 0,
      joinedDate: "2024-01-15",
    },
    {
      id: "4",
      name: "Emma Wilson",
      phone: "+256704567890",
      email: "emma@example.com",
      status: "active",
      balance: 12.75,
      lastActivity: "3 days ago",
      totalExpenses: 15,
      joinedDate: "2023-12-20",
    },
  ]

  // Mock groups data
  const groups: Group[] = [
    {
      id: "1",
      name: "Roommates",
      description: "House expenses and utilities",
      members: ["1", "2", "4"],
      totalExpenses: 25,
      createdBy: "current-user",
      createdAt: "2024-01-01",
    },
    {
      id: "2",
      name: "Work Team",
      description: "Team lunches and office expenses",
      members: ["1", "3"],
      totalExpenses: 8,
      createdBy: "current-user",
      createdAt: "2024-01-10",
    },
  ]

  const filteredFriends = friends.filter(
    (friend) => friend.name.toLowerCase().includes(searchTerm.toLowerCase()) || friend.phone.includes(searchTerm),
  )

  const filteredGroups = groups.filter(
    (group) =>
      group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      group.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />
      default:
        return <AlertCircle className="w-4 h-4 text-red-500" />
    }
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

  const handleAddFriend = () => {
    console.log("Adding friend:", newFriend)
    setNewFriend({ name: "", phone: "", email: "" })
    setShowAddFriend(false)
  }

  const handleCreateGroup = () => {
    console.log("Creating group:", newGroup)
    setNewGroup({ name: "", description: "", members: [] })
    setShowCreateGroup(false)
  }

  const toggleGroupMember = (friendId: string) => {
    setNewGroup((prev) => ({
      ...prev,
      members: prev.members.includes(friendId)
        ? prev.members.filter((id) => id !== friendId)
        : [...prev.members, friendId],
    }))
  }

  return (
    <div className="space-y-4">
      {/* Search and Add Actions */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search friends and groups..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 rounded-xl"
            />
          </div>

          <div className="flex gap-3">
            <Dialog open={showAddFriend} onOpenChange={setShowAddFriend}>
              <DialogTrigger asChild>
                <Button className="flex-1 rounded-xl">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Friend
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Friend</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="friend-name">Name</Label>
                    <Input
                      id="friend-name"
                      placeholder="Enter friend's name"
                      value={newFriend.name}
                      onChange={(e) => setNewFriend((prev) => ({ ...prev, name: e.target.value }))}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="friend-phone">Phone Number</Label>
                    <Input
                      id="friend-phone"
                      placeholder="+256701234567"
                      value={newFriend.phone}
                      onChange={(e) => setNewFriend((prev) => ({ ...prev, phone: e.target.value }))}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="friend-email">Email (Optional)</Label>
                    <Input
                      id="friend-email"
                      type="email"
                      placeholder="friend@example.com"
                      value={newFriend.email}
                      onChange={(e) => setNewFriend((prev) => ({ ...prev, email: e.target.value }))}
                      className="rounded-xl"
                    />
                  </div>
                  <Button
                    onClick={handleAddFriend}
                    className="w-full rounded-xl"
                    disabled={!newFriend.name || !newFriend.phone}
                  >
                    Send Invitation
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={showCreateGroup} onOpenChange={setShowCreateGroup}>
              <DialogTrigger asChild>
                <Button variant="outline" className="flex-1 rounded-xl bg-transparent">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Group
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Create New Group</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="group-name">Group Name</Label>
                    <Input
                      id="group-name"
                      placeholder="e.g., Roommates, Work Team"
                      value={newGroup.name}
                      onChange={(e) => setNewGroup((prev) => ({ ...prev, name: e.target.value }))}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="group-description">Description</Label>
                    <Input
                      id="group-description"
                      placeholder="What's this group for?"
                      value={newGroup.description}
                      onChange={(e) => setNewGroup((prev) => ({ ...prev, description: e.target.value }))}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Add Members</Label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {friends
                        .filter((f) => f.status === "active")
                        .map((friend) => (
                          <div
                            key={friend.id}
                            className={`flex items-center justify-between p-2 rounded-lg border cursor-pointer transition-colors ${
                              newGroup.members.includes(friend.id)
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/50"
                            }`}
                            onClick={() => toggleGroupMember(friend.id)}
                          >
                            <div className="flex items-center gap-2">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="text-xs">
                                  {friend.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm">{friend.name}</span>
                            </div>
                            <div
                              className={`w-4 h-4 rounded border-2 ${
                                newGroup.members.includes(friend.id) ? "border-primary bg-primary" : "border-border"
                              }`}
                            />
                          </div>
                        ))}
                    </div>
                  </div>
                  <Button
                    onClick={handleCreateGroup}
                    className="w-full rounded-xl"
                    disabled={!newGroup.name || newGroup.members.length === 0}
                  >
                    Create Group
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for Friends and Groups */}
      <Tabs defaultValue="friends" className="w-full">
        <TabsList className="grid w-full grid-cols-2 rounded-xl">
          <TabsTrigger value="friends" className="rounded-xl">
            Friends
          </TabsTrigger>
          <TabsTrigger value="groups" className="rounded-xl">
            Groups
          </TabsTrigger>
        </TabsList>

        <TabsContent value="friends" className="space-y-3 mt-4">
          {filteredFriends.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No friends found</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {searchTerm ? "Try adjusting your search" : "Start by adding your first friend"}
                </p>
                <Button onClick={() => setShowAddFriend(true)} className="rounded-xl">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Friend
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredFriends.map((friend) => (
              <Card key={friend.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={friend.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {friend.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{friend.name}</h3>
                          {getStatusIcon(friend.status)}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="w-3 h-3" />
                          <span>{friend.phone}</span>
                        </div>
                        {friend.email && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Mail className="w-3 h-3" />
                            <span>{friend.email}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4 text-sm">
                      <div className="text-center">
                        <p className="font-semibold">{friend.totalExpenses}</p>
                        <p className="text-muted-foreground">Expenses</p>
                      </div>
                      <div className="text-center">
                        <p className="text-muted-foreground">Last active</p>
                        <p className="font-medium">{friend.lastActivity}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-bold ${
                          friend.balance > 0
                            ? "text-green-600"
                            : friend.balance < 0
                              ? "text-red-600"
                              : "text-muted-foreground"
                        }`}
                      >
                        {friend.balance > 0 ? "+" : ""}UGX {Math.abs(friend.balance).toFixed(2)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {friend.balance > 0 ? "owes you" : friend.balance < 0 ? "you owe" : "settled up"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Badge className={`${getStatusColor(friend.status)} border-0`}>{friend.status}</Badge>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="rounded-xl bg-transparent">
                        <MessageCircle className="w-3 h-3 mr-1" />
                        Message
                      </Button>
                      <Button size="sm" className="rounded-xl">
                        <DollarSign className="w-3 h-3 mr-1" />
                        Split Bill
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="groups" className="space-y-3 mt-4">
          {filteredGroups.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No groups found</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {searchTerm ? "Try adjusting your search" : "Create your first group to organize expenses"}
                </p>
                <Button onClick={() => setShowCreateGroup(true)} className="rounded-xl">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Group
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredGroups.map((group) => (
              <Card key={group.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Users className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{group.name}</h3>
                        <p className="text-sm text-muted-foreground">{group.description}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-1">
                        {group.members.slice(0, 4).map((memberId) => {
                          const member = friends.find((f) => f.id === memberId)
                          return member ? (
                            <Avatar key={memberId} className="w-6 h-6 border-2 border-background">
                              <AvatarFallback className="text-xs">
                                {member.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                          ) : null
                        })}
                        {group.members.length > 4 && (
                          <div className="w-6 h-6 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                            <span className="text-xs">+{group.members.length - 4}</span>
                          </div>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">{group.members.length + 1} members</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{group.totalExpenses}</p>
                      <p className="text-xs text-muted-foreground">expenses</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 rounded-xl bg-transparent">
                      View Details
                    </Button>
                    <Button size="sm" className="flex-1 rounded-xl">
                      <Plus className="w-3 h-3 mr-1" />
                      Add Expense
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
