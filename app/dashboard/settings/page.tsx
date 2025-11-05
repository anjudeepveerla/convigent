export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and application settings</p>
      </div>

      <div className="bg-muted border border-border rounded-lg p-6 space-y-6">
        {/* Account Section */}
        <div>
          <h3 className="text-lg font-bold text-foreground mb-4">Account</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground font-medium">Email</p>
                <p className="text-sm text-muted-foreground">demo@convigent.ai</p>
              </div>
              <button className="text-primary hover:underline text-sm">Change</button>
            </div>
            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground font-medium">Subscription</p>
                  <p className="text-sm text-muted-foreground">Pro Plan</p>
                </div>
                <button className="text-primary hover:underline text-sm">Manage</button>
              </div>
            </div>
          </div>
        </div>

        {/* API Section */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-bold text-foreground mb-4">API Keys</h3>
          <p className="text-sm text-muted-foreground mb-4">Manage your API keys for programmatic access</p>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 text-sm font-medium">
            Generate New Key
          </button>
        </div>

        {/* Danger Zone */}
        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-bold text-destructive mb-4">Danger Zone</h3>
          <button className="px-4 py-2 border border-destructive text-destructive rounded-lg hover:bg-destructive/10 text-sm font-medium">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )
}
