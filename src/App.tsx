import { ThemeProvider } from "@/components/theme-provider"
import { Layout } from "@/components/layout"
import { BrowserRouter, Routes, Route } from "react-router-dom"

// Import page components
import ApplicationsPage from "@/pages/applications/applications-page"
import DeviceActivityPage from "@/pages/device-activity/device-activity-page"
import GroupsPage from "@/pages/groups/groups-page"
import LinkedAccountsPage from "@/pages/linked-accounts/linked-accounts-page"
import OrganizationsPage from "@/pages/organizations/organizations-page"
import PersonalInfoPage from "@/pages/personal-info/personal-info-page"
import SecurityPage from "@/pages/security/security-page"

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider defaultTheme="system" storageKey="ui-theme">
        <Layout>
          <Routes>

            {/* Account routes */}
            <Route path="/" element={<PersonalInfoPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/linked-accounts" element={<LinkedAccountsPage />} />
            <Route path="/device-activity" element={<DeviceActivityPage />} />
            <Route path="/applications" element={<ApplicationsPage />} />
            <Route path="/groups" element={<GroupsPage />} />
            <Route path="/organizations" element={<OrganizationsPage />} />

            {/* General routes */}
            <Route path="/settings" element={
              <div className="flex min-h-svh flex-col items-center justify-center">
                <div className="text-center space-y-4">
                  <h1 className="text-3xl font-bold">Settings</h1>
                  <p className="text-muted-foreground">Application settings page</p>
                </div>
              </div>
            } />

            {/* Legal routes */}
            <Route path="/terms-conditions" element={
              <div className="flex min-h-svh flex-col items-center justify-center">
                <div className="text-center space-y-4">
                  <h1 className="text-3xl font-bold">Terms & Conditions</h1>
                  <p className="text-muted-foreground">Terms and conditions page</p>
                </div>
              </div>
            } />

            <Route path="/privacy-policy" element={
              <div className="flex min-h-svh flex-col items-center justify-center">
                <div className="text-center space-y-4">
                  <h1 className="text-3xl font-bold">Privacy Policy</h1>
                  <p className="text-muted-foreground">Privacy policy page</p>
                </div>
              </div>
            } />

          </Routes>
        </Layout>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App