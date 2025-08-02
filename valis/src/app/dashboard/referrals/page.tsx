"use client"

import { motion } from "framer-motion"
import { Users, Copy, Check, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function ReferralsPage() {
  const [copied, setCopied] = useState(false)
  const referralCode = "VALIS2024"
  const referralLink = `${process.env.NEXT_PUBLIC_APP_URL}/sign-up?ref=${referralCode}`

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="w-16 h-16 rounded-2xl manus-gradient flex items-center justify-center mx-auto">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Referral Program</h1>
          <p className="text-muted-foreground text-lg">
            Invite friends and earn 500 credits for each successful signup
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-surface border border-border rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground">0</div>
            <div className="text-sm text-muted-foreground">Total Referrals</div>
          </div>

          <div className="bg-surface border border-border rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mx-auto mb-3">
              <Gift className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-2xl font-bold text-foreground">0</div>
            <div className="text-sm text-muted-foreground">Credits Earned</div>
          </div>

          <div className="bg-surface border border-border rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-green-500" />
            </div>
            <div className="text-2xl font-bold text-foreground">500</div>
            <div className="text-sm text-muted-foreground">Credits per Referral</div>
          </div>
        </motion.div>

        {/* Referral Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface border border-border rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Your Referral Link
          </h2>
          <div className="flex gap-3">
            <div className="flex-1 bg-background border border-border rounded-lg px-4 py-3 font-mono text-sm text-foreground">
              {referralLink}
            </div>
            <Button
              onClick={() => copyToClipboard(referralLink)}
              className="gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            Share this link with friends. When they sign up and start using Valis, 
            you'll both earn 500 credits!
          </p>
        </motion.div>

        {/* How it Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-surface border border-border rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold text-foreground mb-6">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">1</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Share Your Link</h3>
              <p className="text-sm text-muted-foreground">
                Copy your unique referral link and share it with friends
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-secondary font-bold">2</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">They Sign Up</h3>
              <p className="text-sm text-muted-foreground">
                Your friends create an account using your referral link
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-green-500 font-bold">3</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Earn Credits</h3>
              <p className="text-sm text-muted-foreground">
                Both you and your friend receive 500 credits instantly
              </p>
            </div>
          </div>
        </motion.div>

        {/* Referral History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-surface border border-border rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Referral History
          </h2>
          <div className="text-center py-8">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">
              No referrals yet. Start sharing your link to earn credits!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}