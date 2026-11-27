import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import SkillPulseLanding from './components/SkillPulseLanding';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy-loaded Visitor & Auth Routes
const ForgotPasswordScreen = lazy(() => import('./components/ForgotPasswordScreen'));
const FeaturePage = lazy(() => import('./components/FeaturePage'));
const PricingPage = lazy(() => import('./components/PricingPage'));
const AboutPage = lazy(() => import('./components/AboutPage'));
const FAQPage = lazy(() => import('./components/FAQPage'));
const ContactPage = lazy(() => import('./components/ContactPage'));
const SignUp = lazy(() => import('./components/SignUp'));
const Login = lazy(() => import('./components/Login'));
const RoleSelection = lazy(() => import('./components/RoleSelection'));
const CheckoutPage = lazy(() => import('./components/CheckoutPage'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage'));

// Employee Dashboard Components
const DashboardLayout = lazy(() => import('./components/Layout'));
const EmployeeDashboard = lazy(() => import('./components/EmployeeDashboard'));
const MySkillProfile = lazy(() => import('./components/MySkillProfile'));
const SkillAssessment = lazy(() => import('./components/SkillAssessment'));
const AssessmentResults = lazy(() => import('./components/AssessmentResults'));
const LearningRecommendations = lazy(() => import('./components/LearningRecommendations'));
const CourseDetails = lazy(() => import('./components/CourseDetails'));
const MyProgress = lazy(() => import('./components/MyProgress'));
const Certifications = lazy(() => import('./components/Certifications'));
const CareerPaths = lazy(() => import('./components/CareerPaths'));

// TEAM LEADER COMPONENTS
const TeamLeaderDashboard = lazy(() => import('./components/TeamLeaderDashboard'));
const TeamLeaderSkillOverview = lazy(() => import('./components/TeamSkillOverview'));
const TeamMemberProfile = lazy(() => import('./components/TeamMemberProfile'));
const AssignLearning = lazy(() => import('./components/AssignLearning'));
const TeamFormation = lazy(() => import('./components/TeamFormation'));
const PerformanceMonitor = lazy(() => import('./components/PerformanceMonitor'));
const TeamReadinessScore = lazy(() => import('./components/TeamReadinessScore'));
const TeamLeaderSkillGapAnalysis = lazy(() => import('./components/SkillGapAnalysis'));
const TeamTrainingRequests = lazy(() => import('./components/TeamTrainingRequests'));
const TeamReports = lazy(() => import('./components/TeamReports'));

// HR COMPONENTS
const HRDashboard = lazy(() => import('./components/HRDashboard'));
const OrganizationSkillAnalytics = lazy(() => import('./components/OrganizationSkillAnalytics'));
const WorkforcePlanning = lazy(() => import('./components/WorkforcePlanning'));
const ComplianceManagement = lazy(() => import('./components/ComplianceManagement'));
const SuccessionPipeline = lazy(() => import('./components/SuccessionPipeline'));
const SkillGapReports = lazy(() => import('./components/SkillGapReports'));
const TrainingProgramManagement = lazy(() => import('./components/TrainingProgramManagement'));
const EmployeePerformance = lazy(() => import('./components/EmployeePerformance'));
const DepartmentComparison = lazy(() => import('./components/DepartmentComparison'));
const HRInsightsForecasting = lazy(() => import('./components/HRInsightsForecasting'));

// SUPERADMIN COMPONENTS
const SuperAdminDashboard = lazy(() => import('./components/SuperAdminDashboard'));
const TenantManagement = lazy(() => import('./components/TenantManagement'));
const UserManagement = lazy(() => import('./components/UserManagement'));
const RoleManagement = lazy(() => import('./components/RoleManagement'));
const SuperAdminUsersDashboard = lazy(() => import('./components/SuperAdminUsersDashboard'));
const SkillTaxonomyManagement = lazy(() => import('./components/SkillTaxonomyManagement'));
const AIModelConfiguration = lazy(() => import('./components/AIModelConfiguration'));
const SystemParameters = lazy(() => import('./components/SystemParameters'));
const SecuritySettings = lazy(() => import('./components/SecuritySettings'));
const AuditLogsPage = lazy(() => import('./components/AuditTrailLogs'));

// COMPANY ADMIN COMPONENTS
const CompanyAdminDashboard = lazy(() => import('./components/CompanyAdminDashboard'));
const UserRoleGovernance = lazy(() => import('./components/UserRoleGovernance'));
const CompanySkillTaxonomy = lazy(() => import('./components/CompanySkillTaxonomy'));
const IntegrationsHub = lazy(() => import('./components/IntegrationsHub'));
const SecurityAccessPolicies = lazy(() => import('./components/SecurityAccessPolicies'));
const OrgSettingsAuditLogs = lazy(() => import('./components/OrgSettingsAuditLogs'));
const GlobalIntegrations = lazy(() => import('./components/GlobalIntegrations'));
const BillingAndSubscriptions = lazy(() => import('./components/BillingAndSubscriptions'));
const SystemHealthLogs = lazy(() => import('./components/SystemHealthLogs'));
const AuditTrailLogs = lazy(() => import('./components/AuditTrailLogs'));

const WorkspaceSuspended = lazy(() => import('./components/WorkspaceSuspended'));
const AccountSuspended = lazy(() => import('./components/AccountSuspended'));

function LayoutWrapper({ children }) {
  const location = useLocation();
  
  // Exclude list: Includes Company Admin
  const excludePaths = [
    '/signup', 
    '/login', 
    '/checkout',
    '/select-role', 
    '/dashboard', 
    '/team-leader', 
    '/hr-dashboard', 
    '/company-admin',
    '/superadmin',
    '/forgot-password'
  ];
  const shouldExclude = excludePaths.some(path => location.pathname.startsWith(path));

  return (
    <div className="flex flex-col min-h-screen">
      {!shouldExclude && <Navbar />}
      <main className="flex-grow">
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </main>
      {!shouldExclude && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <LayoutWrapper>
        <Routes>
          {/* Workspace & Account Suspended Routes */}
          <Route path="/workspace-suspended" element={<WorkspaceSuspended />} />
          <Route path="/account-suspended" element={<AccountSuspended />} />

          {/* Forgot Password Route */}
          <Route path="/forgot-password" element={<ForgotPasswordScreen />} />

          {/* Landing & Auth Routes */}
          <Route path="/" element={<SkillPulseLanding />} />
          <Route path="features" element={<FeaturePage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="contact" element={<ContactPage />}/>
          <Route path="signup" element={<SignUp />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="login" element={<Login />} />
          {/* Role Selection (Admin only - regular users redirected to their dashboard) */}
          <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN']} />}>
            <Route path="select-role" element={<RoleSelection />} />
          </Route>

          {/* Employee Dashboard Nested Routes (Employee & Super Admin) */}
          <Route element={<ProtectedRoute allowedRoles={['EMPLOYEE', 'SUPER_ADMIN']} />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<EmployeeDashboard />} /> 
              <Route path="profile" element={<MySkillProfile />} />
              <Route path="assessment" element={<SkillAssessment />} />
              <Route path="results" element={<AssessmentResults />} />
              <Route path="learning" element={<LearningRecommendations />} />
              <Route path="courses" element={<CourseDetails />} />
              <Route path="progress" element={<MyProgress />} />
              <Route path="certifications" element={<Certifications />} />
              <Route path="career" element={<CareerPaths />} /> 
            </Route>
          </Route>

          {/* Team Leader Dashboard Routes (Team Leader & Super Admin) - Requires PRO or ENTERPRISE plan */}
          <Route element={<ProtectedRoute allowedRoles={['TEAM_LEADER', 'SUPER_ADMIN']} allowedPlans={['PRO', 'ENTERPRISE']} />}>
            <Route path="/team-leader">
              <Route index element={<TeamLeaderDashboard />} /> 
              <Route path="skill-overview" element={<TeamLeaderSkillOverview />} />
              <Route path="member-profile" element={<TeamMemberProfile />} />
              <Route path="assign-learning" element={<AssignLearning />} />
              <Route path="team-formation" element={<TeamFormation />} />
              <Route path="performance" element={<PerformanceMonitor />} />
              <Route path="readiness" element={<TeamReadinessScore />} />
              <Route path="gap-analysis" element={<TeamLeaderSkillGapAnalysis />} />
              <Route path="requests" element={<TeamTrainingRequests />} />
              <Route path="reports" element={<TeamReports />} />
            </Route>
          </Route>

          {/* HR Routes (HR Manager & Super Admin) - Requires PRO or ENTERPRISE plan */}
          <Route element={<ProtectedRoute allowedRoles={['HR_MANAGER', 'SUPER_ADMIN']} allowedPlans={['PRO', 'ENTERPRISE']} />}>
            <Route path="/hr-dashboard">
              <Route index element={<HRDashboard />} />
              <Route path="skill-analytics" element={<OrganizationSkillAnalytics />} />
              <Route path="workforce-planning" element={<WorkforcePlanning/>} />
              <Route path="compliance-management" element={<ComplianceManagement />} />
              <Route path="career-planning" element={<SuccessionPipeline />} />
              <Route path="skill-gap-reports" element={<SkillGapReports />} />
              <Route path="training-management" element={<TrainingProgramManagement />} />
              <Route path="performance-reports" element={<EmployeePerformance />} />
              <Route path="department-comparison" element={<DepartmentComparison />} />
              <Route path="hr-insights" element={<HRInsightsForecasting />} />
            </Route>
          </Route>

          {/* Company Admin Routes (Company Admin & Super Admin) */}
          <Route element={<ProtectedRoute allowedRoles={['COMPANY_ADMIN', 'SUPER_ADMIN']} />}>
            <Route path="/company-admin">
              <Route index element={<CompanyAdminDashboard />} />
              <Route path="users" element={<UserRoleGovernance />} />
              <Route path="taxonomy" element={<CompanySkillTaxonomy />} />
              
              {/* Requires PRO or ENTERPRISE */}
              <Route element={<ProtectedRoute allowedRoles={['COMPANY_ADMIN', 'SUPER_ADMIN']} allowedPlans={['PRO', 'ENTERPRISE']} />}>
                <Route path="integrations" element={<IntegrationsHub />} />
              </Route>
              
              <Route path="security" element={<SecurityAccessPolicies />} />
              <Route path="settings" element={<OrgSettingsAuditLogs />} />
            </Route>
          </Route>

          {/* Superadmin Main Dashboard Routes Layer (Super Admin Only) */}
          <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN']} />}>
            <Route path="/superadmin">
              <Route index element={<SuperAdminDashboard />} />
              <Route path="dashboard" element={<SuperAdminDashboard />} />
              <Route path="tenants" element={<TenantManagement />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="roles" element={<RoleManagement />} />
              <Route path="taxonomy" element={<SkillTaxonomyManagement/>} />
              <Route path="ai-config" element={<AIModelConfiguration />} />
              <Route path="integrations" element={<GlobalIntegrations />} />
              <Route path="billing" element={<BillingAndSubscriptions />} />
              <Route path="settings" element={<SystemHealthLogs />} />
              <Route path="audit-logs" element={<AuditTrailLogs />} />
            </Route>
          </Route>

          {/* Fallback Custom 404 Route */}
          <Route path="*" element={<NotFoundPage />} />

        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;