import { SEO } from '../components/generals/seo.jsx';
import { Layout } from '../components/generals/layout.jsx';
import { Storefront } from '../components/landing/storefront.jsx';

export default function Home() {
  return (
    <>
      <SEO />
      <Layout>
        <Storefront />
      </Layout>
    </>
  );
}
