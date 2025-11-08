import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Avatar } from "./ui/avatar";
import { Plus, Users, Calendar, DollarSign, Gift, Sparkles, Check } from "lucide-react";

interface GiftPool {
  id: string;
  recipientName: string;
  recipientInitials: string;
  groupName: string;
  eventDate: string;
  targetAmount: number;
  currentAmount: number;
  contributors: number;
  status: "active" | "completed" | "pending";
  yourContribution: number;
  selectedGift?: {
    name: string;
    price: number;
  };
}

export function GiftPools() {
  const [pools, setPools] = useState<GiftPool[]>([
    {
      id: "1",
      recipientName: "Michael Chen",
      recipientInitials: "MC",
      groupName: "Family Group",
      eventDate: "2025-12-15",
      targetAmount: 200,
      currentAmount: 180,
      contributors: 6,
      status: "active",
      yourContribution: 30,
    },
    {
      id: "2",
      recipientName: "Emma Wilson",
      recipientInitials: "EW",
      groupName: "College Friends",
      eventDate: "2025-12-20",
      targetAmount: 150,
      currentAmount: 120,
      contributors: 8,
      status: "active",
      yourContribution: 20,
    },
    {
      id: "3",
      recipientName: "Robert Johnson",
      recipientInitials: "RJ",
      groupName: "Family Group",
      eventDate: "2026-01-10",
      targetAmount: 300,
      currentAmount: 150,
      contributors: 4,
      status: "pending",
      yourContribution: 50,
    },
    {
      id: "4",
      recipientName: "Lisa Anderson",
      recipientInitials: "LA",
      groupName: "Work Team",
      eventDate: "2025-11-28",
      targetAmount: 100,
      currentAmount: 100,
      contributors: 10,
      status: "completed",
      yourContribution: 10,
      selectedGift: {
        name: "Wireless Earbuds - Premium Edition",
        price: 99,
      },
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPool, setSelectedPool] = useState<GiftPool | null>(null);
  const [contributionAmount, setContributionAmount] = useState("");

  const handleContribute = () => {
    if (selectedPool && contributionAmount) {
      const amount = parseFloat(contributionAmount);
      setPools(
        pools.map((pool) => {
          if (pool.id === selectedPool.id) {
            return {
              ...pool,
              currentAmount: pool.currentAmount + amount,
              yourContribution: pool.yourContribution + amount,
            };
          }
          return pool;
        })
      );
      setContributionAmount("");
      setIsDialogOpen(false);
      setSelectedPool(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>;
      case "completed":
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Completed</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Pending</Badge>;
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl">Gift Pools</h2>
          <p className="text-gray-500">Contribute to group gifts for friends and family</p>
        </div>
      </div>

      <div className="flex items-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <Sparkles className="w-5 h-5 text-blue-600" />
        <div>
          <p className="text-sm">Our smart algorithm automatically selects the best gift from the recipient's wishlist!</p>
          <p className="text-xs text-gray-600">
            The gift is chosen based on the pooled amount and priority preferences.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {pools.map((pool) => {
          const progress = (pool.currentAmount / pool.targetAmount) * 100;
          const daysUntil = Math.ceil(
            (new Date(pool.eventDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
          );

          return (
            <Card key={pool.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white">
                    {pool.recipientInitials}
                  </div>
                  <div>
                    <h3 className="text-lg">{pool.recipientName}</h3>
                    <p className="text-sm text-gray-500">{pool.groupName}</p>
                  </div>
                </div>
                {getStatusBadge(pool.status)}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">
                    {formatDate(pool.eventDate)} ({daysUntil > 0 ? `${daysUntil} days` : "Today"})
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Pool Progress</span>
                    <span>
                      ${pool.currentAmount} / ${pool.targetAmount}
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">{pool.contributors} contributors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">You: ${pool.yourContribution}</span>
                  </div>
                </div>

                {pool.selectedGift && pool.status === "completed" && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Gift className="w-4 h-4 text-green-600" />
                      <p className="text-sm">Selected Gift</p>
                    </div>
                    <p className="text-sm">{pool.selectedGift.name}</p>
                    <p className="text-xs text-gray-600">${pool.selectedGift.price}</p>
                  </div>
                )}

                {pool.status === "active" && (
                  <Button
                    className="w-full"
                    onClick={() => {
                      setSelectedPool(pool);
                      setIsDialogOpen(true);
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Contribution
                  </Button>
                )}

                {pool.status === "completed" && (
                  <Button className="w-full" variant="outline" disabled>
                    <Check className="w-4 h-4 mr-2" />
                    Pool Completed
                  </Button>
                )}

                {pool.status === "pending" && (
                  <Button
                    className="w-full"
                    variant="outline"
                    onClick={() => {
                      setSelectedPool(pool);
                      setIsDialogOpen(true);
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Contribute
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Contribution</DialogTitle>
          </DialogHeader>
          {selectedPool && (
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Contributing to</p>
                <p>{selectedPool.recipientName}'s Gift</p>
                <p className="text-sm text-gray-500">{selectedPool.groupName}</p>
              </div>
              <div>
                <Label htmlFor="amount">Contribution Amount ($)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={contributionAmount}
                  onChange={(e) => setContributionAmount(e.target.value)}
                  placeholder="Enter amount"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Remaining: ${selectedPool.targetAmount - selectedPool.currentAmount}
                </p>
              </div>
              <Button onClick={handleContribute} className="w-full">
                Confirm Contribution
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
