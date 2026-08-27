import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import Reservation from '@/components/Reservation';
import Footer from '@/components/Footer';
import { getDictionary, Locale } from '@/i18n/dictionaries';

export default async function Home(props: { params: Promise<{ lang: string }> }) {
  const params = await props.params;
  const dict = await getDictionary(params.lang as Locale);

  return (
    <main className="min-h-screen bg-black">
      <Navbar dict={dict} currentLang={params.lang} />
      <Hero dict={dict} />
      <Services dict={dict} />
      <Gallery dict={dict} />
      <Reservation dict={dict} />
      <Footer dict={dict} />
    </main>
  );
}
