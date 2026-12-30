export const metadata = {
  title: "首頁 - 2023 體驗營切版任務二",
  description:
    "AI 工具王首頁，介紹服務、合作夥伴與客戶評價，並提供 AI 工具的搜尋與分類篩選。六角學院 2023 體驗營切版作品。",
  alternates: { canonical: "/" },
};

import HomeTitle from "@/components/home/HomeTitle";
import DecoAnimation from "@/components/ui/DecoAnimation";
import OurServices from "@/components/home/OurServices";
import OurClients from "@/components/home/OurClients";
import Testimonial from "@/components/home/Testimonial";
import AiToolsList from "@/components/AiToolsList";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <HomeTitle />
      <DecoAnimation align="end" />
      <OurServices />
      <OurClients />
      <Testimonial />
      <AiToolsList />
      <CTA />
    </>
  );
}
