import React, { memo } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { ServiceTemplate } from './pages/ServiceTemplate'
import { EBranch } from './pages/EBranch'
import { Tools } from './pages/Tools'
import { Pricing } from './pages/Pricing'
import { TutorialDetail } from './pages/TutorialDetail'
import { BranchRegistrationTutorial } from './pages/tutorials/BranchRegistrationTutorial'
import { CompanyFormationPage } from './pages/services/CompanyFormationPage'
import { MailboxPage } from './pages/services/MailboxPage'
import { AccountingPage } from './pages/services/AccountingPage'
import { TaxFilingPage } from './pages/services/TaxFilingPage'
import { CorporateSecretaryPage } from './pages/services/CorporateSecretaryPage'
import { LegalPage } from './pages/services/LegalPage'
import { MarketingServicesPage } from './pages/services/MarketingServicesPage'
import { CompanyEssentialsPage } from './pages/services/CompanyEssentialsPage'
import { BranchRegistrationRequirements } from './pages/BranchRegistrationRequirements'
import './styles/globals.css'
import { motion, AnimatePresence } from 'framer-motion'
export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/services/company-formation"
          element={<CompanyFormationPage />}
        />
        <Route path="/services/mailbox" element={<MailboxPage />} />
        <Route path="/services/accounting" element={<AccountingPage />} />
        <Route path="/services/tax-filing" element={<TaxFilingPage />} />
        <Route
          path="/services/corporate-secretary"
          element={<CorporateSecretaryPage />}
        />
        <Route path="/services/legal" element={<LegalPage />} />
        <Route path="/services/marketing" element={<MarketingServicesPage />} />
        <Route
          path="/services/company-essentials"
          element={<CompanyEssentialsPage />}
        />
        <Route path="/services/:serviceId" element={<ServiceTemplate />} />
        <Route path="/services" element={<ServiceTemplate />} />
        <Route path="/ebranch" element={<EBranch />} />
        <Route
          path="/ebranch/branch-registration-requirements"
          element={<BranchRegistrationRequirements />}
        />
        <Route path="/tools" element={<Tools />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/tutorials/:tutorialId" element={<TutorialDetail />} />
        {/* Country-specific branch registration tutorials */}
        <Route
          path="/tutorials/branch-registration"
          element={<BranchRegistrationTutorial />}
        />
        <Route
          path="/tutorials/branch-registration/:country"
          element={<BranchRegistrationTutorial />}
        />
        {/* Country-specific VAT requirement tutorials */}
        <Route
          path="/tutorials/:country-vat-requirements"
          element={<TutorialDetail />}
        />
        {/* Country-specific corporate tax filing tutorials */}
        <Route
          path="/tutorials/:country-corporate-tax-filing"
          element={<TutorialDetail />}
        />
        {/* Country-specific business bank account tutorials */}
        <Route
          path="/tutorials/:country-business-bank-account"
          element={<TutorialDetail />}
        />
        {/* Country-specific employment tutorials */}
        <Route
          path="/tutorials/hiring-employees-:country"
          element={<TutorialDetail />}
        />
        <Route
          path="/tutorials/:country-employment-contracts"
          element={<TutorialDetail />}
        />
        {/* Country-specific business entity tutorials */}
        <Route
          path="/tutorials/choosing-:country-business-entity"
          element={<TutorialDetail />}
        />
        <Route
          path="/tutorials/setting-up-:country-company"
          element={<TutorialDetail />}
        />
        {/* Country-specific document tutorials */}
        <Route
          path="/tutorials/required-documents-:country"
          element={<TutorialDetail />}
        />
        {/* Country-specific compliance tutorials */}
        <Route
          path="/tutorials/:country-compliance-calendar"
          element={<TutorialDetail />}
        />
        <Route
          path="/tutorials/:country-ubo-registration"
          element={<TutorialDetail />}
        />
        {/* Country-specific financing tutorials */}
        <Route
          path="/tutorials/:country-business-financing"
          element={<TutorialDetail />}
        />
      </Routes>
    </Router>
  )
}
