import type { Metadata } from "next";
import Page from "@/components/Page";

export const metadata: Metadata = { title: "FAQ | KernelX OS" };

export default function Faq() {
  return (
    <Page
      blocks={[
        {
          id: "faq",
          title: "Questions and answers",
          cards: [
            { title: "Is it a new kernel?", text: "No. It is Linux from Debian 13, with optional KernelX changes." },
            { title: "Will Windows programs run?", text: "Not natively. Some work through Wine, which is not included." },
            { title: "Is it ready for daily use?", text: "It is a release candidate. Test it in a VM or live session first." },
            { title: "Which computers?", text: "ARM64 UEFI machines and VMs, plus x86-64 PC builds. Hardware testing is still needed." },
          ],
        },
      ]}
    />
  );
}
