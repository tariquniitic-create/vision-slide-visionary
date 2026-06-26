
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppChat from '@/components/WhatsAppChat.jsx';
import ScrollToTopButton from '@/components/ScrollToTopButton.jsx';
import { Toaster } from '@/components/ui/toaster';

import HomePage from '@/pages/HomePage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import DigitalMarketingPage from '@/pages/services/DigitalMarketingPage.jsx';
import WebsiteDevelopmentPage from '@/pages/services/WebsiteDevelopmentPage.jsx';
import SoftwareDevelopmentPage from '@/pages/services/SoftwareDevelopmentPage.jsx';
import AppDevelopmentPage from '@/pages/services/AppDevelopmentPage.jsx';
import BrandingPage from '@/pages/services/BrandingPage.jsx';
import PrintingPage from '@/pages/services/PrintingPage.jsx';
import ExhibitionStallPage from '@/pages/services/ExhibitionStallPage.jsx';
import IndustryPage from '@/pages/services/IndustryPage.jsx';

// Digital Marketing Sub-services
import SeoServicePage from '@/pages/services/digital-marketing/SeoServicePage.jsx';
import LocalSeoServicePage from '@/pages/services/digital-marketing/LocalSeoServicePage.jsx';
import GoogleAdsPage from '@/pages/services/digital-marketing/GoogleAdsPage.jsx';
import SocialMediaManagementPage from '@/pages/services/digital-marketing/SocialMediaManagementPage.jsx';
import MetaAdsPage from '@/pages/services/digital-marketing/MetaAdsPage.jsx';

// Website Development Sub-services
import StaticWebsiteDevelopmentPage from '@/pages/services/website-development/StaticWebsiteDevelopmentPage.jsx';
import DynamicWebsiteDevelopmentPage from '@/pages/services/website-development/DynamicWebsiteDevelopmentPage.jsx';
import ResponsiveWebsiteDevelopmentPage from '@/pages/services/website-development/ResponsiveWebsiteDevelopmentPage.jsx';
import CustomWebsiteDevelopmentPage from '@/pages/services/website-development/CustomWebsiteDevelopmentPage.jsx';
import EcommerceWebsiteDevelopmentPage from '@/pages/services/website-development/EcommerceWebsiteDevelopmentPage.jsx';
import WordPressWebsiteDevelopmentPage from '@/pages/services/website-development/WordPressWebsiteDevelopmentPage.jsx';
import ShopifyDevelopmentPage from '@/pages/services/website-development/ShopifyDevelopmentPage.jsx';

// Software Development Sub-services
import ErpSoftwareDevelopmentPage from '@/pages/services/software-development/ErpSoftwareDevelopmentPage.jsx';
import SoftwareProductDevelopmentPage from '@/pages/services/software-development/SoftwareProductDevelopmentPage.jsx';
import CustomSoftwareDevelopmentPage from '@/pages/services/software-development/CustomSoftwareDevelopmentPage.jsx';
import SaasDevelopmentPage from '@/pages/services/software-development/SaasDevelopmentPage.jsx';

// App Development Sub-services
import AndroidAppDevelopmentPage from '@/pages/services/app-development/AndroidAppDevelopmentPage.jsx';
import IphoneApplicationDevelopmentPage from '@/pages/services/app-development/IphoneApplicationDevelopmentPage.jsx';
import ReactNativeAppDevelopmentPage from '@/pages/services/app-development/ReactNativeAppDevelopmentPage.jsx';
import FlutterAppDevelopmentPage from '@/pages/services/app-development/FlutterAppDevelopmentPage.jsx';
import CrossPlatformAppPage from '@/pages/services/app-development/CrossPlatformAppPage.jsx';

// Branding Sub-services
import LogoDesignPage from '@/pages/services/branding/LogoDesignPage.jsx';
import BrandingKitPage from '@/pages/services/branding/BrandingKitPage.jsx';
import BrochureDesignPage from '@/pages/services/branding/BrochureDesignPage.jsx';
import CorporateOfficeDesigningPage from '@/pages/services/branding/CorporateOfficeDesigningPage.jsx';
import PackagingDesigningPage from '@/pages/services/branding/PackagingDesigningPage.jsx';

// Printing Sub-services
import VisitingCardPage from '@/pages/services/printing/VisitingCardPage.jsx';
import NfcVisitingCardPage from '@/pages/services/printing/NfcVisitingCardPage.jsx';
import BrochurePage from '@/pages/services/printing/BrochurePage.jsx';
import CorporateOfficeBrandPrintingPage from '@/pages/services/printing/CorporateOfficeBrandPrintingPage.jsx';
import StandyPage from '@/pages/services/printing/StandyPage.jsx';
import BannerPage from '@/pages/services/printing/BannerPage.jsx';

// Exhibition Stall Sub-services
import ExhibitionStallDesigningPage from '@/pages/services/exhibition-stall/ExhibitionStallDesigningPage.jsx';
import ExhibitionStallFabricationPage from '@/pages/services/exhibition-stall/ExhibitionStallFabricationPage.jsx';
import ExhibitionPanelDesigningPage from '@/pages/services/exhibition-stall/ExhibitionPanelDesigningPage.jsx';
import ExhibitionPanelPrintingPage from '@/pages/services/exhibition-stall/ExhibitionPanelPrintingPage.jsx';

// Industry Solutions Sub-services
import PlasticIndustryPage from '@/pages/services/industry/PlasticIndustryPage.jsx';
import RotomouldingIndustryPage from '@/pages/services/industry/RotomouldingIndustryPage.jsx';
import ChemicalIndustryPage from '@/pages/services/industry/ChemicalIndustryPage.jsx';
import HealthCareIndustryPage from '@/pages/services/industry/HealthCareIndustryPage.jsx';
import RealEstateIndustryPage from '@/pages/services/industry/RealEstateIndustryPage.jsx';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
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
      <Footer />
      
      <WhatsAppChat />
      <ScrollToTopButton />
      <Toaster />
    </Router>
  );
}

export default App;
