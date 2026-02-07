import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { ShoppingCart, Package, Users, TrendingUp } from "lucide-react";

interface Stats {
  totalOrders: number;
  totalProducts: number;
  totalUsers: number;
  pendingOrders: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
    pendingOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [ordersRes, productsRes, pendingRes] = await Promise.all([
          supabase.from("orders").select("id", { count: "exact", head: true }),
          supabase.from("products").select("id", { count: "exact", head: true }),
          supabase.from("orders").select("id", { count: "exact", head: true }).eq("status", "pending"),
        ]);

        // Get unique users from orders
        const { data: usersData } = await supabase
          .from("orders")
          .select("user_id");

        const uniqueUsers = new Set(usersData?.map((o) => o.user_id) || []);

        setStats({
          totalOrders: ordersRes.count || 0,
          totalProducts: productsRes.count || 0,
          totalUsers: uniqueUsers.size,
          pendingOrders: pendingRes.count || 0,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingCart,
      description: "All time orders",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Products",
      value: stats.totalProducts,
      icon: Package,
      description: "Active products",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Customers",
      value: stats.totalUsers,
      icon: Users,
      description: "Unique customers",
      color: "text-blue-600",
      bgColor: "bg-blue-600/10",
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      icon: TrendingUp,
      description: "Awaiting processing",
      color: "text-orange-600",
      bgColor: "bg-orange-600/10",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your business</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title} className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {loading ? "..." : stat.value}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="font-serif">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Use the sidebar to manage orders, products, and view customer information.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
