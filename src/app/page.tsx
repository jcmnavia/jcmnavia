import {Nav} from '@/app/components/site/nav';
import {Hero} from '@/app/components/sections/hero';
import {Loop} from '@/app/components/sections/loop';
import {Systems} from '@/app/components/sections/systems';
import {Work} from '@/app/components/sections/work';
import {Stack} from '@/app/components/sections/stack';
import {About} from '@/app/components/sections/about';
import {Contact} from '@/app/components/sections/contact';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Loop />
        <Systems />
        <Work />
        <Stack />
        <About />
      </main>
      <Contact />
    </>
  );
}
