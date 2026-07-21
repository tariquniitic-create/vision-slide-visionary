
import React, { Suspense, lazy } from 'react';
import { Route, Routes, BrowserRouter as Router, useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import Hreflang from '@/components/Hreflang.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppChat from '@/components/WhatsAppChat.jsx';
import ScrollToTopButton from '@/components/ScrollToTopButton.jsx';
import { Toaster } from '@/components/ui/toaster';
import QuoteFormModal from '@/components/QuoteFormModal.jsx';

// HomePage is eager for the fastest initial paint (landing / LCP).
import HomePage from '@/pages/HomePage.jsx';

// All other routes are code-split so they only download when visited.
const AboutPage = lazy(() => import('@/pages/AboutPage.jsx'));
const BlogPage = lazy(() => import('@/pages/BlogPage.jsx'));
const BlogPostPage = lazy(() => import('@/pages/BlogPostPage.jsx'));
const AdminLoginPage = lazy(() => import('@/pages/admin/AdminLoginPage.jsx'));
const AdminPostsPage = lazy(() => import('@/pages/admin/AdminPostsPage.jsx'));
const AdminPostEditorPage = lazy(() => import('@/pages/admin/AdminPostEditorPage.jsx'));
const AdminSettingsPage = lazy(() => import('@/pages/admin/AdminSettingsPage.jsx'));
const ContactPage = lazy(() => import('@/pages/ContactPage.jsx'));
const DigitalMarketingPage = lazy(() => import('@/pages/services/DigitalMarketingPage.jsx'));
const WebsiteDevelopmentPage = lazy(() => import('@/pages/services/WebsiteDevelopmentPage.jsx'));
const SoftwareDevelopmentPage = lazy(() => import('@/pages/services/SoftwareDevelopmentPage.jsx'));
const AppDevelopmentPage = lazy(() => import('@/pages/services/AppDevelopmentPage.jsx'));
const BrandingPage = lazy(() => import('@/pages/services/BrandingPage.jsx'));
const PrintingPage = lazy(() => import('@/pages/services/PrintingPage.jsx'));
const ExhibitionStallPage = lazy(() => import('@/pages/services/ExhibitionStallPage.jsx'));
const IndustryPage = lazy(() => import('@/pages/services/IndustryPage.jsx'));

// Digital Marketing Sub-services
const SeoServicePage = lazy(() => import('@/pages/services/digital-marketing/SeoServicePage.jsx'));
const LocalSeoServicePage = lazy(() => import('@/pages/services/digital-marketing/LocalSeoServicePage.jsx'));
const GoogleAdsPage = lazy(() => import('@/pages/services/digital-marketing/GoogleAdsPage.jsx'));
const SocialMediaManagementPage = lazy(() => import('@/pages/services/digital-marketing/SocialMediaManagementPage.jsx'));
const MetaAdsPage = lazy(() => import('@/pages/services/digital-marketing/MetaAdsPage.jsx'));

// Website Development Sub-services
const StaticWebsiteDevelopmentPage = lazy(() => import('@/pages/services/website-development/StaticWebsiteDevelopmentPage.jsx'));
const DynamicWebsiteDevelopmentPage = lazy(() => import('@/pages/services/website-development/DynamicWebsiteDevelopmentPage.jsx'));
const ResponsiveWebsiteDevelopmentPage = lazy(() => import('@/pages/services/website-development/ResponsiveWebsiteDevelopmentPage.jsx'));
const CustomWebsiteDevelopmentPage = lazy(() => import('@/pages/services/website-development/CustomWebsiteDevelopmentPage.jsx'));
const EcommerceWebsiteDevelopmentPage = lazy(() => import('@/pages/services/website-development/EcommerceWebsiteDevelopmentPage.jsx'));
const WordPressWebsiteDevelopmentPage = lazy(() => import('@/pages/services/website-development/WordPressWebsiteDevelopmentPage.jsx'));
const ShopifyDevelopmentPage = lazy(() => import('@/pages/services/website-development/ShopifyDevelopmentPage.jsx'));

// Software Development Sub-services
const ErpSoftwareDevelopmentPage = lazy(() => import('@/pages/services/software-development/ErpSoftwareDevelopmentPage.jsx'));
const SoftwareProductDevelopmentPage = lazy(() => import('@/pages/services/software-development/SoftwareProductDevelopmentPage.jsx'));
const CustomSoftwareDevelopmentPage = lazy(() => import('@/pages/services/software-development/CustomSoftwareDevelopmentPage.jsx'));
const SaasDevelopmentPage = lazy(() => import('@/pages/services/software-development/SaasDevelopmentPage.jsx'));

// App Development Sub-services
const AndroidAppDevelopmentPage = lazy(() => import('@/pages/services/app-development/AndroidAppDevelopmentPage.jsx'));
const IphoneApplicationDevelopmentPage = lazy(() => import('@/pages/services/app-development/IphoneApplicationDevelopmentPage.jsx'));
const ReactNativeAppDevelopmentPage = lazy(() => import('@/pages/services/app-development/ReactNativeAppDevelopmentPage.jsx'));
const FlutterAppDevelopmentPage = lazy(() => import('@/pages/services/app-development/FlutterAppDevelopmentPage.jsx'));
const CrossPlatformAppPage = lazy(() => import('@/pages/services/app-development/CrossPlatformAppPage.jsx'));

// Branding Sub-services
const LogoDesignPage = lazy(() => import('@/pages/services/branding/LogoDesignPage.jsx'));
const BrandingKitPage = lazy(() => import('@/pages/services/branding/BrandingKitPage.jsx'));
const BrochureDesignPage = lazy(() => import('@/pages/services/branding/BrochureDesignPage.jsx'));
const CorporateOfficeDesigningPage = lazy(() => import('@/pages/services/branding/CorporateOfficeDesigningPage.jsx'));
const PackagingDesigningPage = lazy(() => import('@/pages/services/branding/PackagingDesigningPage.jsx'));

// Printing Sub-services
const VisitingCardPage = lazy(() => import('@/pages/services/printing/VisitingCardPage.jsx'));
const NfcVisitingCardPage = lazy(() => import('@/pages/services/printing/NfcVisitingCardPage.jsx'));
const BrochurePage = lazy(() => import('@/pages/services/printing/BrochurePage.jsx'));
const CorporateOfficeBrandPrintingPage = lazy(() => import('@/pages/services/printing/CorporateOfficeBrandPrintingPage.jsx'));
const StandyPage = lazy(() => import('@/pages/services/printing/StandyPage.jsx'));
const BannerPage = lazy(() => import('@/pages/services/printing/BannerPage.jsx'));

// Exhibition Stall Sub-services
const ExhibitionStallDesigningPage = lazy(() => import('@/pages/services/exhibition-stall/ExhibitionStallDesigningPage.jsx'));
const ExhibitionStallFabricationPage = lazy(() => import('@/pages/services/exhibition-stall/ExhibitionStallFabricationPage.jsx'));
const ExhibitionPanelDesigningPage = lazy(() => import('@/pages/services/exhibition-stall/ExhibitionPanelDesigningPage.jsx'));
const ExhibitionPanelPrintingPage = lazy(() => import('@/pages/services/exhibition-stall/ExhibitionPanelPrintingPage.jsx'));

// Industry Solutions Sub-services
const PlasticIndustryPage = lazy(() => import('@/pages/services/industry/PlasticIndustryPage.jsx'));
const RotomouldingIndustryPage = lazy(() => import('@/pages/services/industry/RotomouldingIndustryPage.jsx'));
const ChemicalIndustryPage = lazy(() => import('@/pages/services/industry/ChemicalIndustryPage.jsx'));
const HealthCareIndustryPage = lazy(() => import('@/pages/services/industry/HealthCareIndustryPage.jsx'));
const RealEstateIndustryPage = lazy(() => import('@/pages/services/industry/RealEstateIndustryPage.jsx'));

function AppShell() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  return (
    <>
      <ScrollToTop />
      {!isAdmin && <Hreflang />}
      {!isAdmin && <Header />}
      <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminPostsPage />} />
          <Route path="/admin/posts/new" element={<AdminPostEditorPage />} />
          <Route path="/admin/posts/:id" element={<AdminPostEditorPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />

          {/* Main Services */}
          <Route path="/services/digital-marketing" element={<DigitalMarketingPage />} />
          <Route path="/services/website-development" element={<WebsiteDevelopmentPage />} />
          <Route path="/services/software-development" element={<SoftwareDevelopmentPage />} />
          <Route path="/services/app-development" element={<AppDevelopmentPage />} />
          <Route path="/services/branding" element={<BrandingPage />} />
          <Route path="/services/printing" element={<PrintingPage />} />
          <Route path="/services/exhibition-stall" element={<ExhibitionStallPage />} />
          <Route path="/services/industry" element={<IndustryPage />} />

          {/* Digital Marketing Sub-services */}
          <Route path="/services/digital-marketing/seo-service" element={<SeoServicePage />} />
          <Route path="/services/digital-marketing/local-seo-service" element={<LocalSeoServicePage />} />
          <Route path="/services/digital-marketing/google-ads" element={<GoogleAdsPage />} />
          <Route path="/services/digital-marketing/social-media-management" element={<SocialMediaManagementPage />} />
          <Route path="/services/digital-marketing/meta-ads" element={<MetaAdsPage />} />

          {/* Website Development Sub-services */}
          <Route path="/services/website-development/static-website-development" element={<StaticWebsiteDevelopmentPage />} />
          <Route path="/services/website-development/dynamic-website-development" element={<DynamicWebsiteDevelopmentPage />} />
          <Route path="/services/website-development/responsive-website-development" element={<ResponsiveWebsiteDevelopmentPage />} />
          <Route path="/services/website-development/custom-website-development" element={<CustomWebsiteDevelopmentPage />} />
          <Route path="/services/website-development/ecommerce-website-development" element={<EcommerceWebsiteDevelopmentPage />} />
          <Route path="/services/website-development/wordpress-website-development" element={<WordPressWebsiteDevelopmentPage />} />
          <Route path="/services/website-development/shopify-development" element={<ShopifyDevelopmentPage />} />

          {/* Software Development Sub-services */}
          <Route path="/services/software-development/erp-software-development" element={<ErpSoftwareDevelopmentPage />} />
          <Route path="/services/software-development/software-product-development" element={<SoftwareProductDevelopmentPage />} />
          <Route path="/services/software-development/custom-software-development" element={<CustomSoftwareDevelopmentPage />} />
          <Route path="/services/software-development/saas-development" element={<SaasDevelopmentPage />} />

          {/* App Development Sub-services */}
          <Route path="/services/app-development/android-app-development" element={<AndroidAppDevelopmentPage />} />
          <Route path="/services/app-development/iphone-application-development" element={<IphoneApplicationDevelopmentPage />} />
          <Route path="/services/app-development/react-native-app-development" element={<ReactNativeAppDevelopmentPage />} />
          <Route path="/services/app-development/flutter-app-development" element={<FlutterAppDevelopmentPage />} />
          <Route path="/services/app-development/cross-platform-app" element={<CrossPlatformAppPage />} />

          {/* Branding Sub-services */}
          <Route path="/services/branding/logo-design" element={<LogoDesignPage />} />
          <Route path="/services/branding/branding-kit" element={<BrandingKitPage />} />
          <Route path="/services/branding/brochure-design" element={<BrochureDesignPage />} />
          <Route path="/services/branding/corporate-office-designing" element={<CorporateOfficeDesigningPage />} />
          <Route path="/services/branding/packaging-designing" element={<PackagingDesigningPage />} />

          {/* Printing Sub-services */}
          <Route path="/services/printing/visiting-card" element={<VisitingCardPage />} />
          <Route path="/services/printing/nfc-visiting-card" element={<NfcVisitingCardPage />} />
          <Route path="/services/printing/brochure" element={<BrochurePage />} />
          <Route path="/services/printing/corporate-office-brand-printing" element={<CorporateOfficeBrandPrintingPage />} />
          <Route path="/services/printing/standy" element={<StandyPage />} />
          <Route path="/services/printing/banner" element={<BannerPage />} />

          {/* Exhibition Stall Sub-services */}
          <Route path="/services/exhibition-stall/3d-exhibition-stall-designing" element={<ExhibitionStallDesigningPage />} />
          <Route path="/services/exhibition-stall/3d-exhibition-stall-fabrication" element={<ExhibitionStallFabricationPage />} />
          <Route path="/services/exhibition-stall/exhibition-panel-designing" element={<ExhibitionPanelDesigningPage />} />
          <Route path="/services/exhibition-stall/exhibition-panel-printing" element={<ExhibitionPanelPrintingPage />} />

          {/* Industry Solutions Sub-services */}
          <Route path="/services/industry/plastic-industry" element={<PlasticIndustryPage />} />
          <Route path="/services/industry/rotomoulding-industry" element={<RotomouldingIndustryPage />} />
          <Route path="/services/industry/chemical-industry" element={<ChemicalIndustryPage />} />
          <Route path="/services/industry/health-care-industry" element={<HealthCareIndustryPage />} />
          <Route path="/services/industry/real-estate-industry" element={<RealEstateIndustryPage />} />
        </Routes>
      </Suspense>
      {!isAdmin && <Footer />}
      {!isAdmin && <WhatsAppChat />}
      {!isAdmin && <ScrollToTopButton />}
      {!isAdmin && <QuoteFormModal />}
      <Toaster />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
