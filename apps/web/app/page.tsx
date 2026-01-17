
import { Footer, Header, Main } from "@/sections";
import Silk from "@/components/Silk"


export default function Home() {
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto] relative">
     
     <div className="w-screen  absolute -z-10 h-full ">
  <Silk
    speed={4}
    scale={0.4}
    color="#401ECF"
    noiseIntensity={2}
    rotation={0}
  />
</div>

      <Header />
      <Main />
      <Footer />

    </div>
  );
}
