import HeroSection from '@/components/HeroSection';
import ServicesOverview from '@/components/ServicesOverview';
import TechStack from '@/components/TechStack';
import FeaturedProjects from '@/components/FeaturedProjects';
import StructuredData from '@/components/StructuredData';
import { getHomepageData } from '@/lib/strapi';
import { generateOrganizationSchema, generateWebsiteSchema } from '@/lib/seo';

export default async function Home() {
  const { companyInfo, services, featuredProjects } = await getHomepageData();

  // Generate structured data
  const structuredData = [];

  if (companyInfo) {
    structuredData.push(generateOrganizationSchema(companyInfo));
  }

  structuredData.push(generateWebsiteSchema());

  return (
    <div>
      <StructuredData data={structuredData} />
      <HeroSection companyInfo={companyInfo} />
      <ServicesOverview services={services} />
      <TechStack />
      <FeaturedProjects projects={featuredProjects} />
    </div>
  );
}
