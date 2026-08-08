'use client'

import Link from 'next/link'
import { adminNavigation } from '@/data/navigation'
import { LayoutDashboard, Package, FolderTree, Wrench, ShoppingCart, CalendarCheck, FileText, Settings, LogOut, Bell, User } from 'lucide-react'
import { COMPANY } from '@/lib/constants'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, Package, FolderTree, Wrench, ShoppingCart, CalendarCheck, FileText, Settings,
}

export default function AdminDashboardPage() {
  const stats = [
    { label: 'Total Products', value: '156', change: '+12 this month', color: 'bg-secondary/10 text-secondary' },
    { label: 'Active Services', value: '17', change: '3 bookings today', color: 'bg-accent/10 text-accent' },
    { label: 'Monthly Orders', value: '48', change: '+8% vs last month', color: 'bg-preowned/10 text-preowned' },
    { label: 'Pending Inquiries', value: '12', change: '5 urgent', color: 'bg-destructive/10 text-destructive' },
  ]

  const recentOrders = [
    { id: 'ORD-1024', customer: 'Rafiq Ahmed', product: 'Dell Latitude 5540', amount: '৳82,000', status: 'Confirmed' },
    { id: 'ORD-1023', customer: 'Fatima Rahman', product: 'CCTV 16CH Package', amount: '৳95,000', status: 'Processing' },
    { id: 'ORD-1022', customer: 'Arif Hassan', product: 'Custom Gaming PC', amount: '৳1,20,000', status: 'Delivered' },
    { id: 'ORD-1021', customer: 'Kamal Uddin', product: 'HP EliteBook 840 G6', amount: '৳34,500', status: 'Confirmed' },
    { id: 'ORD-1020', customer: 'Nusrat Jahan', product: 'iMac SSD Upgrade', amount: '৳8,500', status: 'Completed' },
  ]

  const statusColor: Record<string, string> = {
    Confirmed: 'bg-blue-100 text-blue-700',
    Processing: 'bg-amber-100 text-amber-700',
    Delivered: 'bg-green-100 text-green-700',
    Completed: 'bg-green-100 text-green-700',
  }

  return (
    <div className="min-h-screen bg-light-bg flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-primary text-white flex-shrink-0">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">T</span>
            </div>
            <div>
              <span className="font-heading font-bold text-sm block">TechBD</span>
              <span className="text-xs text-white/50">Admin Panel</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {adminNavigation.map((item, i) => {
            const Icon = iconMap[item.icon || ''] || LayoutDashboard
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${i === 0 ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors">
            <LogOut className="w-5 h-5" />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="bg-white border-b border-border px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-heading font-semibold text-foreground">Dashboard</h1>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
              <Bell className="w-5 h-5 text-muted" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                <User className="w-4 h-4 text-secondary" />
              </div>
              <span className="text-sm font-medium text-foreground hidden md:block">Admin</span>
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {/* Stats grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map(s => (
              <div key={s.label} className="bg-white rounded-xl border border-border p-5">
                <p className="text-sm text-muted mb-1">{s.label}</p>
                <p className="text-2xl font-heading font-bold text-foreground mb-1">{s.value}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${s.color}`}>{s.change}</span>
              </div>
            ))}
          </div>

          {/* Recent orders */}
          <div className="bg-white rounded-xl border border-border">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <h2 className="font-heading font-semibold text-foreground">Recent Orders</h2>
              <span className="text-xs text-muted">Demo data</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs text-muted border-b border-border">
                    <th className="px-5 py-3 font-medium">Order ID</th>
                    <th className="px-5 py-3 font-medium">Customer</th>
                    <th className="px-5 py-3 font-medium">Product/Service</th>
                    <th className="px-5 py-3 font-medium">Amount</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order.id} className="border-b border-border/50 last:border-0 hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 text-sm font-medium text-secondary">{order.id}</td>
                      <td className="px-5 py-4 text-sm text-foreground">{order.customer}</td>
                      <td className="px-5 py-4 text-sm text-muted">{order.product}</td>
                      <td className="px-5 py-4 text-sm font-medium text-foreground">{order.amount}</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[order.status] || ''}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-center text-xs text-muted mt-8">
            This is a demo admin dashboard. Connect to your backend API to populate real data.
          </p>
        </div>
      </div>
    </div>
  )
}
