import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Plus, Trash2, Edit2, ExternalLink, Eye, EyeOff } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface WishlistItem {
  id: string;
  name: string;
  price: number;
  url: string;
  imageUrl: string;
  priority: "high" | "medium" | "low";
  category: string;
}

export function MyWishlist() {
  const [items, setItems] = useState<WishlistItem[]>([
    {
      id: "1",
      name: "Sony WH-1000XM5 Headphones",
      price: 399,
      url: "https://example.com",
      imageUrl: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80",
      priority: "high",
      category: "Electronics",
    },
    {
      id: "2",
      name: "Kindle Paperwhite",
      price: 139,
      url: "https://example.com",
      imageUrl: "https://images.unsplash.com/photo-1592428122519-e001c46dd2c7?w=400&q=80",
      priority: "medium",
      category: "Electronics",
    },
    {
      id: "3",
      name: "Running Shoes - Nike Air Zoom",
      price: 160,
      url: "https://example.com",
      imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
      priority: "high",
      category: "Sports",
    },
    {
      id: "4",
      name: "Coffee Maker - Breville",
      price: 299,
      url: "https://example.com",
      imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&q=80",
      priority: "medium",
      category: "Home",
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newItem, setNewItem] = useState({
    name: "",
    price: "",
    url: "",
    imageUrl: "",
    priority: "medium" as const,
    category: "",
  });

  const handleAddItem = () => {
    if (newItem.name && newItem.price) {
      const item: WishlistItem = {
        id: Date.now().toString(),
        name: newItem.name,
        price: parseFloat(newItem.price),
        url: newItem.url || "https://example.com",
        imageUrl: newItem.imageUrl || "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&q=80",
        priority: newItem.priority,
        category: newItem.category || "Other",
      };
      setItems([...items, item]);
      setNewItem({
        name: "",
        price: "",
        url: "",
        imageUrl: "",
        priority: "medium",
        category: "",
      });
      setIsDialogOpen(false);
    }
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 hover:bg-red-100";
      case "medium":
        return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100";
      case "low":
        return "bg-green-100 text-green-700 hover:bg-green-100";
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-100";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl">My Secret Wishlist</h2>
          <p className="text-gray-500">Only you can see this. Others will only see it when they pool for you.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add Wishlist Item</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Item Name</Label>
                <Input
                  id="name"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  placeholder="Sony WH-1000XM5 Headphones"
                />
              </div>
              <div>
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  value={newItem.price}
                  onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                  placeholder="399"
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  placeholder="Electronics"
                />
              </div>
              <div>
                <Label htmlFor="url">Product URL (optional)</Label>
                <Input
                  id="url"
                  value={newItem.url}
                  onChange={(e) => setNewItem({ ...newItem, url: e.target.value })}
                  placeholder="https://..."
                />
              </div>
              <div>
                <Label htmlFor="imageUrl">Image URL (optional)</Label>
                <Input
                  id="imageUrl"
                  value={newItem.imageUrl}
                  onChange={(e) => setNewItem({ ...newItem, imageUrl: e.target.value })}
                  placeholder="https://..."
                />
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <select
                  id="priority"
                  className="w-full p-2 border rounded-md"
                  value={newItem.priority}
                  onChange={(e) =>
                    setNewItem({ ...newItem, priority: e.target.value as "high" | "medium" | "low" })
                  }
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <Button onClick={handleAddItem} className="w-full">
                Add to Wishlist
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-2 p-4 bg-purple-50 border border-purple-200 rounded-lg">
        <EyeOff className="w-5 h-5 text-purple-600" />
        <div>
          <p className="text-sm">Your wishlist is private and hidden from everyone.</p>
          <p className="text-xs text-gray-600">
            When someone pools money for you, our smart algorithm picks the best gift within their budget.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-square bg-gray-100 relative">
              <ImageWithFallback
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              <Badge className={`absolute top-2 right-2 ${getPriorityColor(item.priority)}`}>
                {item.priority}
              </Badge>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-lg line-clamp-2">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.category}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-2xl text-purple-600">${item.price}</p>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDeleteItem(item.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {items.length === 0 && (
        <Card className="p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <div>
              <p className="text-lg">No items in your wishlist yet</p>
              <p className="text-sm text-gray-500">Add items you'd love to receive as gifts</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
