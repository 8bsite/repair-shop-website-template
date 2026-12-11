import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Diagnosis from '@/components/sections/Diagnosis';
import Prices from '@/components/sections/Prices';
import Bench from '@/components/sections/Bench';
import Parts from '@/components/sections/Parts';
import Refurb from '@/components/sections/Refurb';
import Fleet from '@/components/sections/Fleet';
import Mailin from '@/components/sections/Mailin';
import Reviews from '@/components/sections/Reviews';
import Faq from '@/components/sections/Faq';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Opening />
        <Diagnosis />
        <Prices />
        <Bench />
        <Parts />
        <Refurb />
        <Fleet />
        <Mailin />
        <Reviews />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
