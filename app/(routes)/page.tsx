import ComponentGlobalHeader from "@/components/_global/Component.global.header";
import ComponentGlobalFooter from "@/components/_global/Component.global.footer";
import ComponentHomeHero from "@/components/home/Component.home.hero";
import ComponentHomeFeatures from "@/components/home/Component.home.features";
import ComponentHomeServicesBanner from "@/components/home/Component.home.services.banner";
import ComponentHomeAbout from "@/components/home/Component.home.about";
import ComponentHomeNews from "@/components/home/Component.home.news";

const Page = () => {
  return (
    <>
      <ComponentGlobalHeader />
      <main>
        <ComponentHomeHero />
        <ComponentHomeFeatures />
        <ComponentHomeServicesBanner />
        <ComponentHomeAbout />
        <ComponentHomeNews />
      </main>
      <ComponentGlobalFooter />
    </>
  );
};

export default Page;
