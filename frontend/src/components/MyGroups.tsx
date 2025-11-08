import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import { Plus, Users, Gift, Settings, UserPlus, Calendar } from "lucide-react";

interface Group {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  activePoolsCount: number;
  members: { name: string; initials: string }[];
  upcomingEvents: number;
}

export function MyGroups() {
  const [groups, setGroups] = useState<Group[]>([
    {
      id: "1",
      name: "Family Group",
      description: "Johnson Family",
      memberCount: 8,
      activePoolsCount: 2,
      members: [
        { name: "Michael Chen", initials: "MC" },
        { name: "Sarah Johnson", initials: "SJ" },
        { name: "Robert Johnson", initials: "RJ" },
        { name: "Emily Chen", initials: "EC" },
      ],
      upcomingEvents: 3,
    },
    {
      id: "2",
      name: "College Friends",
      description: "University Squad 2020",
      memberCount: 12,
      activePoolsCount: 1,
      members: [
        { name: "Emma Wilson", initials: "EW" },
        { name: "Alex Brown", initials: "AB" },
        { name: "Jordan Lee", initials: "JL" },
        { name: "Taylor Swift", initials: "TS" },
      ],
      upcomingEvents: 2,
    },
    {
      id: "3",
      name: "Work Team",
      description: "Marketing Department",
      memberCount: 15,
      activePoolsCount: 0,
      members: [
        { name: "Lisa Anderson", initials: "LA" },
        { name: "Chris Martin", initials: "CM" },
        { name: "Dana White", initials: "DW" },
        { name: "Pat Kim", initials: "PK" },
      ],
      upcomingEvents: 1,
    },
    {
      id: "4",
      name: "Book Club",
      description: "Monthly Readers",
      memberCount: 6,
      activePoolsCount: 0,
      members: [
        { name: "Maria Garcia", initials: "MG" },
        { name: "James Lee", initials: "JL" },
        { name: "Nina Patel", initials: "NP" },
      ],
      upcomingEvents: 0,
    },
    {
      id: "5",
      name: "Neighbors",
      description: "Oak Street Community",
      memberCount: 10,
      activePoolsCount: 0,
      members: [
        { name: "Tom Wilson", initials: "TW" },
        { name: "Sue Davis", initials: "SD" },
        { name: "Mike Brown", initials: "MB" },
      ],
      upcomingEvents: 1,
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newGroup, setNewGroup] = useState({
    name: "",
    description: "",
  });

  const handleCreateGroup = () => {
    if (newGroup.name) {
      const group: Group = {
        id: Date.now().toString(),
        name: newGroup.name,
        description: newGroup.description,
        memberCount: 1,
        activePoolsCount: 0,
        members: [{ name: "Sarah Johnson", initials: "SJ" }],
        upcomingEvents: 0,
      };
      setGroups([...groups, group]);
      setNewGroup({ name: "", description: "" });
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl">My Groups</h2>
          <p className="text-gray-500">Manage your gifting groups and communities</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create Group
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Group</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="groupName">Group Name</Label>
                <Input
                  id="groupName"
                  value={newGroup.name}
                  onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                  placeholder="Family, Friends, Colleagues..."
                />
              </div>
              <div>
                <Label htmlFor="groupDescription">Description</Label>
                <Input
                  id="groupDescription"
                  value={newGroup.description}
                  onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                  placeholder="A brief description of the group"
                />
              </div>
              <Button onClick={handleCreateGroup} className="w-full">
                Create Group
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => (
          <Card key={group.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg">{group.name}</h3>
                  {group.activePoolsCount > 0 && (
                    <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                      {group.activePoolsCount} Active
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-500">{group.description}</p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {group.members.slice(0, 4).map((member, index) => (
                    <div
                      key={index}
                      className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-xs border-2 border-white"
                    >
                      {member.initials}
                    </div>
                  ))}
                  {group.memberCount > 4 && (
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs border-2 border-white">
                      +{group.memberCount - 4}
                    </div>
                  )}
                </div>
                <span className="text-sm text-gray-600">{group.memberCount} members</span>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Gift className="w-4 h-4" />
                  <span>{group.activePoolsCount} pools</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{group.upcomingEvents} events</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Invite
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Settings className="w-4 h-4 mr-2" />
                  Manage
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {groups.length === 0 && (
        <Card className="p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <div>
              <p className="text-lg">No groups yet</p>
              <p className="text-sm text-gray-500">Create a group to start organizing gifts with others</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
