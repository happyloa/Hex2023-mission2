export const metadata = {
  title: "定價 - 2023 體驗營切版任務二",
  description:
    "AI 工具王定價頁，列出四種 AI 模型的價格與使用規範，並整理付款方式、租用期限等常見問題。六角學院 2023 體驗營切版作品。",
  alternates: { canonical: "/pricing" },
};

import PricingTitle from "@/components/pricing/PricingTitle";
import DecoAnimation from "@/components/ui/DecoAnimation";
import AiModelsPricing from "@/components/pricing/AiModelsPricing";
import UsageRegulation from "@/components/pricing/UsageRegulation";
import AiToolsList from "@/components/AiToolsList";
import FAQ from "@/components/pricing/FAQ";

export default function Pricing() {
  return (
    <>
      <PricingTitle />
      <DecoAnimation align="start" />
      <AiModelsPricing />
      <UsageRegulation />
      <AiToolsList />
      <FAQ />
    </>
  );
}
