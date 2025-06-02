import React from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { TutorialContent } from '../components/tutorials/TutorialContent';
import { RelatedTutorials } from '../components/tutorials/RelatedTutorials';
import { CtaSection } from '../components/home/CtaSection';
export function TutorialDetail() {
  // This would normally come from a CMS or API
  // For demonstration, using static content
  const tutorialSteps = [{
    title: 'Determine the Right Entity Type',
    content: 'The first step in setting up a Dutch company is determining the right entity type for your business. The most common types are the BV (private limited company), Branch Office, and Sole Proprietorship. Each has different legal and tax implications. A BV provides limited liability protection and is the preferred choice for most international businesses. A Branch Office is not a separate legal entity but an extension of your foreign company. A Sole Proprietorship is suitable for individual entrepreneurs. Consider factors like liability protection, tax benefits, and business complexity when making your decision.',
    isCompleted: true
  }, {
    title: 'Choose a Company Name',
    content: "Select a unique name for your Dutch company that complies with local naming regulations. The name must not be identical or too similar to existing companies, misleading, or contrary to public order. You can check name availability through the Dutch Chamber of Commerce (KVK) database. For a BV, the name must include 'Besloten Vennootschap' or the abbreviation 'B.V.' We recommend conducting a thorough name search and potentially a trademark search to avoid future legal issues.",
    isCompleted: true
  }, {
    title: 'Prepare Required Documents',
    content: "For a Dutch BV, you'll need to prepare several documents: 1) Articles of Association (drafted by a notary), 2) Proof of identity for all directors and shareholders, 3) Proof of address for the company's registered office, 4) Information about the company's activities, 5) Details of share capital and distribution. For foreign directors and shareholders, documents may need to be apostilled or legalized. All non-Dutch documents typically require certified translations.",
    isActive: true
  }, {
    title: 'Appoint Directors and Shareholders',
    content: 'Decide on the management structure of your Dutch company. A BV requires at least one director (managing director) and one shareholder. These can be the same person or separate individuals/entities. There is no requirement for directors or shareholders to be Dutch residents or nationals. However, having a local director can simplify certain operational aspects. Document the appointments in the Articles of Association and maintain a shareholders register.'
  }, {
    title: 'Establish Share Capital',
    content: 'For a Dutch BV, the minimum required share capital is €0.01. However, most companies start with a higher amount, typically €1 to €10,000, depending on the business needs. The share capital can be deposited in any currency, but it will be registered in euros. The capital contribution can be in cash or in kind (assets). For contributions in kind, a description and valuation report may be required.'
  }, {
    title: 'Execute Deed of Incorporation',
    content: 'The incorporation of a Dutch BV must be executed by a Dutch civil law notary. The notary will prepare the deed of incorporation, which includes the Articles of Association. All directors and shareholders must provide power of attorney to the notary if they cannot be present in person for the signing. The notary will verify all documents and identities before executing the deed.'
  }, {
    title: 'Register with the Chamber of Commerce',
    content: "After the notarial deed is executed, the company must be registered with the Dutch Chamber of Commerce (KVK) within eight days. The registration includes details about the company's activities, directors, shareholders, and authorized representatives. Upon registration, the company receives a KVK number and is automatically registered with the Dutch Tax Authorities."
  }, {
    title: 'Open a Dutch Bank Account',
    content: "Open a Dutch corporate bank account for your business operations. This typically requires a personal visit to the bank, though some banks offer remote account opening for certain clients. You'll need to provide the company's registration documents, proof of identity for directors and UBOs (Ultimate Beneficial Owners), and business plan. The process can take 2-4 weeks, so plan accordingly."
  }];
  const relatedTutorials = [{
    title: 'Dutch VAT Registration and Compliance',
    category: 'Tax',
    duration: '8 min read',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    href: '/tutorials/dutch-vat-registration'
  }, {
    title: 'Opening a Dutch Business Bank Account',
    category: 'Finance',
    duration: '6 min read',
    image: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    href: '/tutorials/dutch-business-bank-account'
  }, {
    title: 'Dutch Corporate Tax Basics',
    category: 'Tax',
    duration: '9 min read',
    image: 'https://images.unsplash.com/photo-1586486855514-8c633cc6fd25?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    href: '/tutorials/dutch-corporate-tax-basics'
  }];
  return <MainLayout>
      <TutorialContent title="Setting Up a Dutch BV Company" category="Company Formation" duration="10 min read" date="May 15, 2023" author="John Smith" heroImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" steps={tutorialSteps} currentStep={3} />
      <RelatedTutorials tutorials={relatedTutorials} />
      <CtaSection />
    </MainLayout>;
}