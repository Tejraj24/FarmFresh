import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Loader2, Users as UsersIcon } from "lucide-react";

interface UserInfo {
  user_id: string;
  email: string;
  order_count: number;
  total_spent: number;
  last_order_at: string | null;
}

export default function Users() {
  const [users, setUsers] = useState<UserInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      // Get all orders to derive user information
      const { data: orders, error } = await supabase
        .from("orders")
        .select("user_id, total_amount, created_at")
        .order("created_at", { ascending: false });

      if (error) throw error;

      // Aggregate user data from orders
      const userMap = new Map<string, UserInfo>();

      orders?.forEach((order) => {
        const existing = userMap.get(order.user_id);
        if (existing) {
          existing.order_count += 1;
          existing.total_spent += order.total_amount;
        } else {
          userMap.set(order.user_id, {
            user_id: order.user_id,
            email: `User ${order.user_id.slice(0, 8)}...`,
            order_count: 1,
            total_spent: order.total_amount,
            last_order_at: order.created_at,
          });
        }
      });

      setUsers(Array.from(userMap.values()));
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">Users</h1>
        <p className="text-muted-foreground mt-1">View customer information</p>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UsersIcon className="h-5 w-5" />
            Customer Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          {users.length === 0 ? (
            <div className="text-center py-8">
              <UsersIcon className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">
                No customers with orders yet
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User ID</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead>Total Spent</TableHead>
                  <TableHead>Last Order</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.user_id}>
                    <TableCell className="font-mono text-sm">
                      {user.user_id.slice(0, 8)}...
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{user.order_count}</Badge>
                    </TableCell>
                    <TableCell className="font-medium text-primary">
                      ₹{user.total_spent.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      {user.last_order_at
                        ? new Date(user.last_order_at).toLocaleDateString()
                        : "-"}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          user.order_count >= 5
                            ? "bg-primary/10 text-primary border-primary/20"
                            : ""
                        }
                      >
                        {user.order_count >= 5 ? "Regular" : "New"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Total Customers</p>
              <p className="text-2xl font-bold text-foreground">{users.length}</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold text-primary">
                ₹{users.reduce((acc, u) => acc + u.total_spent, 0).toFixed(2)}
              </p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">Regular Customers</p>
              <p className="text-2xl font-bold text-foreground">
                {users.filter((u) => u.order_count >= 5).length}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
