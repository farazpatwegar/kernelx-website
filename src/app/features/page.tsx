import type { Metadata } from "next";
import Page from "@/components/Page";

export const metadata: Metadata = { title: "Features | KernelX OS" };

export default function Features() {
  return (
    <Page
      blocks={[
        {
          id: "kx",
          title: "One command for daily developer jobs",
          intro: "kx ships with the desktop.",
          cards: [
            { title: "Check your setup", text: "Git identity, SSH key, file watchers, disk space and KVM.", code: "kx doctor" },
            { title: "Start a project", text: "Create a project from a template in ~/Projects.", code: "kx new python my-app" },
            { title: "Test on your phone", text: "Share a folder on your local network with a QR code.", code: "kx serve dist" },
            { title: "Limit memory", text: "Stop a heavy build from taking over the machine.", code: "kx cap 2G npm run build" },
            { title: "Run offline", text: "Run a command with no network access.", code: "kx offline npm test" },
            { title: "Freeze an app", text: "Pause a process and resume it later.", code: "kx pause firefox-esr\nkx resume firefox-esr" },
          ],
        },
        {
          id: "system",
          title: "Under the hood",
          cards: [
            { title: "KernelX kernel (optional)", text: "Debian’s kernel source with low-latency settings, BBR, zswap, Android binder and /proc/kernelx. You build it yourself.", code: "./kernel/build.sh" },
            { title: "Light on memory", text: "Compressed swap in RAM, earlyoom and capped system logs." },
            { title: "Window animations", text: "Picom animates windows and steps aside when there is no real GPU.", code: "kx effects on" },
            { title: "Security defaults", text: "Firewall, AppArmor, automatic security updates and hardened kernel settings." },
          ],
        },
      ]}
    />
  );
}
