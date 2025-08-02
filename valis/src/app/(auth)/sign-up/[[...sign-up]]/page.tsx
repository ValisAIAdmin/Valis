import { SignUp } from "@clerk/nextjs"

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl manus-gradient flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-white">V</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Join Valis</h1>
          <p className="text-muted-foreground">Start building with AI - Get 1,500 free credits</p>
        </div>
        
        <SignUp 
          appearance={{
            elements: {
              formButtonPrimary: "bg-primary hover:bg-primary/90 text-primary-foreground",
              card: "bg-surface border border-border shadow-lg",
              headerTitle: "text-foreground",
              headerSubtitle: "text-muted-foreground",
              socialButtonsBlockButton: "bg-surface border border-border text-foreground hover:bg-surface-hover",
              formFieldInput: "bg-input border border-border text-foreground",
              formFieldLabel: "text-foreground",
              identityPreviewText: "text-foreground",
              formButtonReset: "text-primary hover:bg-surface",
            }
          }}
        />
      </div>
    </div>
  )
}