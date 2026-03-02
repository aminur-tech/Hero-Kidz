import Banner from "@/components/home/Banner";
import FeatureProducts from "@/components/home/FeatureProducts";
import Test from "@/components/Test";
import { authOptions } from "@/lib/authOptions";
import { Feature } from "framer-motion";
import { getServerSession } from "next-auth";
import Image from "next/image";

export default async function Home() {
  const session = await getServerSession(authOptions);
  return (
    <div>
      {/* <Test></Test>
      <p>{JSON.stringify(session)}</p> */}
      <section>
        <Banner></Banner>
      </section>

      <section>
       <FeatureProducts/>
      </section>
    </div>
  );
}
