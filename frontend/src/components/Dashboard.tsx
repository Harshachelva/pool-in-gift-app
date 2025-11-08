import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Gift, Users, Heart, TrendingUp, Calendar, DollarSign } from "lucide-react";

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">My Wishlist</p>
              <p className="text-3xl mt-1">12</p>
            </div>
            <Heart className="w-8 h-8 text-purple-200" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-pink-500 to-pink-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-100 text-sm">Active Pools</p>
              <p className="text-3xl mt-1">3</p>
            </div>
            <Gift className="w-8 h-8 text-pink-200" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">My Groups</p>
              <p className="text-3xl mt-1">5</p>
            </div>
            <Users className="w-8 h-8 text-blue-200" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Total Pooled</p>
              <p className="text-3xl mt-1">$450</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-200" />
          </div>
        </Card>
      </div>

      {/* Active Gift Pools */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl">Active Gift Pools</h2>
          <Button onClick={() => onNavigate("pools")}>View All</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg">Michael's Birthday</h3>
                <p className="text-sm text-gray-500">Family Group</p>
              </div>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Event: Dec 15, 2025</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Pooled: $180 / $200</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: "90%" }}></div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">6 contributors</span>
              </div>
            </div>
            <Button className="w-full mt-4" variant="outline" onClick={() => onNavigate("pools")}>
              Contribute
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg">Emma's Graduation</h3>
                <p className="text-sm text-gray-500">College Friends</p>
              </div>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Event: Dec 20, 2025</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Pooled: $120 / $150</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: "80%" }}></div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">8 contributors</span>
              </div>
            </div>
            <Button className="w-full mt-4" variant="outline" onClick={() => onNavigate("pools")}>
              Contribute
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg">Dad's Retirement</h3>
                <p className="text-sm text-gray-500">Family Group</p>
              </div>
              <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Pending</Badge>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Event: Jan 10, 2026</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <DollarSign className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Pooled: $150 / $300</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: "50%" }}></div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">4 contributors</span>
              </div>
            </div>
            <Button className="w-full mt-4" variant="outline" onClick={() => onNavigate("pools")}>
              Contribute
            </Button>
          </Card>
        </div>
      </div>

      {/* Upcoming Events */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl">Upcoming Events</h2>
          <Button variant="ghost">View Calendar</Button>
        </div>
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex flex-col items-center justify-center text-white">
                <span className="text-xs">DEC</span>
                <span className="text-lg">15</span>
              </div>
              <div className="flex-1">
                <p>Michael's Birthday Party</p>
                <p className="text-sm text-gray-500">Gift will be revealed</p>
              </div>
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">7 days</Badge>
            </div>

            <div className="flex items-center gap-4 p-4 bg-pink-50 rounded-lg">
              <div className="w-12 h-12 bg-pink-500 rounded-lg flex flex-col items-center justify-center text-white">
                <span className="text-xs">DEC</span>
                <span className="text-lg">20</span>
              </div>
              <div className="flex-1">
                <p>Emma's Graduation</p>
                <p className="text-sm text-gray-500">Gift will be revealed</p>
              </div>
              <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-100">12 days</Badge>
            </div>

            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex flex-col items-center justify-center text-white">
                <span className="text-xs">JAN</span>
                <span className="text-lg">10</span>
              </div>
              <div className="flex-1">
                <p>Dad's Retirement Celebration</p>
                <p className="text-sm text-gray-500">Gift will be revealed</p>
              </div>
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">33 days</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
