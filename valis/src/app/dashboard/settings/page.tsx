"use client"

import { motion } from "framer-motion"
import { Settings, User, CreditCard, Bell, Shield } from "lucide-react"
import { useUser, UserButton } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  const { user } = useUser()

  return (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-surface border border-border flex items-center justify-center">
              <Settings className="w-6 h-6 text-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Settings</h1>
              <p className="text-muted-foreground">
                Manage your account and preferences
              </p>
            </div>
          </div>
        </motion.div>

        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-surface border border-border rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <User className="w-5 h-5 text-foreground" />
            <h2 className="text-xl font-semibold text-foreground">Profile</h2>
          </div>
          
          <div className="flex items-center gap-6">
            <UserButton 
              appearance={{
                elements: {
                  avatarBox: "w-16 h-16"
                }
              }}
            />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">
                {user?.firstName} {user?.lastName}
              </h3>
              <p className="text-muted-foreground">
                {user?.emailAddresses[0]?.emailAddress}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Joined {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Recently"}
              </p>
            </div>
            <Button variant="outline">
              Edit Profile
            </Button>
          </div>
        </motion.div>

        {/* Account Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface border border-border rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-5 h-5 text-foreground" />
            <h2 className="text-xl font-semibold text-foreground">Account</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <h3 className="font-medium text-foreground">Email Notifications</h3>
                <p className="text-sm text-muted-foreground">
                  Receive updates about your projects and credits
                </p>
              </div>
              <Button variant="outline" size="sm">
                Configure
              </Button>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <h3 className="font-medium text-foreground">Two-Factor Authentication</h3>
                <p className="text-sm text-muted-foreground">
                  Add an extra layer of security to your account
                </p>
              </div>
              <Button variant="outline" size="sm">
                Enable
              </Button>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-medium text-foreground">API Access</h3>
                <p className="text-sm text-muted-foreground">
                  Generate API keys for programmatic access
                </p>
              </div>
              <Button variant="outline" size="sm">
                Manage
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Billing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-surface border border-border rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <CreditCard className="w-5 h-5 text-foreground" />
            <h2 className="text-xl font-semibold text-foreground">Billing</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <h3 className="font-medium text-foreground">Current Plan</h3>
                <p className="text-sm text-muted-foreground">
                  Free plan with 1,500 credits
                </p>
              </div>
              <Button variant="outline" size="sm">
                Upgrade
              </Button>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <h3 className="font-medium text-foreground">Payment Method</h3>
                <p className="text-sm text-muted-foreground">
                  No payment method on file
                </p>
              </div>
              <Button variant="outline" size="sm">
                Add Card
              </Button>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-medium text-foreground">Billing History</h3>
                <p className="text-sm text-muted-foreground">
                  View your past invoices and payments
                </p>
              </div>
              <Button variant="outline" size="sm">
                View History
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-surface border border-border rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-5 h-5 text-foreground" />
            <h2 className="text-xl font-semibold text-foreground">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <h3 className="font-medium text-foreground">Project Updates</h3>
                <p className="text-sm text-muted-foreground">
                  Get notified when your projects are completed
                </p>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full p-1 cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
              </div>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <h3 className="font-medium text-foreground">Credit Alerts</h3>
                <p className="text-sm text-muted-foreground">
                  Alert when your credits are running low
                </p>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full p-1 cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
              </div>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-medium text-foreground">Marketing Emails</h3>
                <p className="text-sm text-muted-foreground">
                  Receive updates about new features and tips
                </p>
              </div>
              <div className="w-12 h-6 bg-muted rounded-full p-1 cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-surface border border-destructive/20 rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold text-destructive mb-4">Danger Zone</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-medium text-foreground">Delete Account</h3>
                <p className="text-sm text-muted-foreground">
                  Permanently delete your account and all associated data
                </p>
              </div>
              <Button variant="destructive" size="sm">
                Delete Account
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}