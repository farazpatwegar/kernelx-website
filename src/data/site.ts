export const REPO = "https://github.com/farazpatwegar/KernalX";
const doc = (f: string) => `${REPO}/blob/main/docs/${f}`;

export const site = {
  name: "KernelX OS",
  version: "1.0.0",
  tagline: "A small Debian desktop that stays out of a developer's way.",
  description:
    "KernelX OS is a lightweight Debian 13 desktop for ARM64 UEFI computers and Apple Silicon virtual machines, with a command palette, a system hub and 20 opt-in developer environments.",
  repo: REPO,
  author: "Faraz Patwegar",
  authorUrl: "https://github.com/farazpatwegar",
  url: "https://farazpatwegar.github.io/KernalX",
};

export const screens = [
  {
    id: "desktop",
    label: "Desktop",
    src: "/images/desktop.webp",
    alt: "The KernelX desktop with a floating dock on the left and a status bar showing workspaces, CPU, memory, disk and clock",
    caption:
      "A floating dock on the left and a status bar with workspaces, live CPU, memory, disk and IP, search, tray and clock.",
  },
  {
    id: "palette",
    label: "Command palette",
    src: "/images/command-palette.webp",
    alt: "The KernelX command palette open over the desktop",
    caption:
      "Super+Space opens apps, projects, actions and arithmetic. Start with > to run a command in a terminal.",
  },
  {
    id: "hub",
    label: "KernelX Hub",
    src: "/images/hub-environments.webp",
    alt: "KernelX Hub listing optional developer environments with install buttons",
    caption:
      "KernelX Hub covers system overview, environments, projects, appearance, firewall, updates, Git identity and SSH keys.",
  },
];

export const specs = [
  { term: "Base", detail: "Debian 13 Trixie, ARM64, UEFI boot" },
  { term: "Targets", detail: "ARM64 UEFI computers and Apple Silicon virtual machines (UTM)" },
  { term: "Desktop", detail: "Xfce 4.20 on X11, LightDM, docklike taskbar with Whisker menu" },
  { term: "Look", detail: "Graphite & Volt theme, Papirus icons, JetBrains Mono, original wallpapers" },
  { term: "Included", detail: "Firefox ESR, Thunar, terminal, text editor, image viewer, screenshot tool, task manager" },
  { term: "System", detail: "NetworkManager, PipeWire audio, UTM/QEMU guest tools" },
  { term: "Image", detail: "Debian Live Build, XZ-compressed SquashFS, Debian repositories only" },
  { term: "Not included", detail: "SDKs, compilers and large editors. You add them when you need them." },
];

export const shortcuts = [
  { keys: "Super + Space", action: "Command palette" },
  { keys: "Super + H", action: "KernelX Hub" },
  { keys: "Super + D", action: "Developer environments" },
  { keys: "Super + A", action: "Start menu" },
  { keys: "Super + Return", action: "Terminal" },
  { keys: "Super + E", action: "Files" },
  { keys: "Ctrl + Shift + Esc", action: "Task manager" },
  { keys: "Print", action: "Screenshot" },
];

export const templates = ["Python", "Node", "web", "C", "Go", "Rust", "shell"];

export const environments = [
  { id: "node", name: "Node.js", note: "Node.js and npm" },
  { id: "python", name: "Python", note: "Python 3, pip, venv" },
  { id: "java", name: "Java", note: "OpenJDK 21, Maven, Gradle" },
  { id: "php", name: "PHP", note: "PHP CLI, Composer" },
  { id: "cpp", name: "C and C++", note: "build-essential, CMake, Ninja, GDB" },
  { id: "rust", name: "Rust", note: "rustc, Cargo" },
  { id: "go", name: "Go", note: "Go toolchain" },
  { id: "react-native", name: "React Native", note: "Node.js and npm only" },
  { id: "android", name: "Android", note: "SDK, platform tools, ADB, Fastboot" },
  { id: "docker", name: "Docker", note: "Docker Engine" },
  { id: "podman", name: "Podman", note: "Rootless containers" },
  { id: "postgresql", name: "PostgreSQL", note: "Database server" },
  { id: "mariadb", name: "MariaDB", note: "Database server" },
  { id: "redis", name: "Redis", note: "In-memory store" },
  { id: "sqlite", name: "SQLite", note: "Embedded database" },
  { id: "pnpm", name: "pnpm", note: "Node.js package manager" },
  { id: "pipx", name: "pipx", note: "Python app installer" },
  { id: "github-cli", name: "GitHub CLI", note: "gh command" },
  { id: "editors", name: "Editors", note: "Terminal editors" },
  { id: "terminal-tools", name: "Terminal tools", note: "Everyday CLI utilities" },
];

export const docs = [
  { title: "Installation and first use", text: "Run in UTM, write a USB drive, first login.", href: doc("installation-guide.md") },
  { title: "Build and release guide", text: "Prerequisites, the safe build sequence and artifact checks.", href: doc("build-instructions.md") },
  { title: "Developer tools", text: "kx, kernelx-dev and the Developer Manager.", href: doc("developer-guide.md") },
  { title: "Optional environments", text: "The packages each profile installs.", href: doc("optional-environments.md") },
  { title: "Troubleshooting", text: "Display scaling, boot and build problems.", href: doc("troubleshooting.md") },
  { title: "Architecture", text: "How the image and the desktop are put together.", href: doc("architecture.md") },
];
