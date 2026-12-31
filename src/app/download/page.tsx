import type { Metadata } from "next";
import Page from "@/components/Page";

export const metadata: Metadata = { title: "Get KernelX OS" };

export default function Download() {
  return (
    <Page
      blocks={[
        {
          id: "get",
          title: "Get KernelX OS",
          intro: "There is no ready-made download yet. Build the ISO in one of these ways.",
          cards: [
            { title: "In your browser (x86-64 PCs)", text: "Fork the repository, open Actions, run Build ISO and download the artifact." },
            { title: "On Debian 13 (ARM64 or AMD64)", text: "Run as root. The ISO appears in output/.", code: "git clone https://github.com/farazpatwegar/KernalX.git\ncd KernalX\n./build.sh --fresh" },
            { title: "Try it safely", text: "Write the ISO to USB and start the live session. Back up first: installing can erase your disk." },
            { title: "Secure Boot", text: "The optional custom kernel is unsigned, so Secure Boot must be off to use it." },
          ],
        },
      ]}
    />
  );
}
