export type CommandCategory = "env" | "inspect" | "dev" | "build" | "installer";

export interface CliCommand {
  cat: CommandCategory;
  catLabel: string;
  cmd: string;
  desc: string;
  flags: string;
}

export const CATEGORIES: { id: "all" | CommandCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "env", label: "Environment & Setup" },
  { id: "inspect", label: "Inspect & Migrate" },
  { id: "dev", label: "Dev & Test" },
  { id: "build", label: "Build & Package" },
  { id: "installer", label: "Setup GUI App" },
];

export const INSTALLER_PLATFORMS = [
  {
    platform: "Windows (x64 / ARM64)",
    pkg: "PingNative-Setup-x64.exe / -arm64.exe",
    root: "%LOCALAPPDATA%\\PingNative",
    cli: "%LOCALAPPDATA%\\PingNative\\bin",
    tools: "MSVC C++ Build Tools + Windows SDK",
  },
  {
    platform: "macOS (Apple Silicon / Intel)",
    pkg: "PingNative-arm64.pkg / -x64.pkg",
    root: "~/.pingnative",
    cli: "~/.pingnative/bin",
    tools: "Xcode Command Line Tools + macOS SDK",
  },
  {
    platform: "Ubuntu / Debian (x64 / ARM64)",
    pkg: "pingnative-amd64.deb / -arm64.deb",
    root: "~/.local/share/pingnative",
    cli: "~/.local/bin",
    tools: "gcc / clang + build-essential",
  },
  {
    platform: "Fedora / RHEL (x64 / ARM64)",
    pkg: "pingnative-x86_64.rpm / -aarch64.rpm",
    root: "~/.local/share/pingnative",
    cli: "~/.local/bin",
    tools: "gcc / clang + devel libraries",
  },
];

export const COMMANDS: CliCommand[] = [
  {
    cat: "env",
    catLabel: "Environment & Setup",
    cmd: "pingnative --version",
    desc: "Prints the installed PingNative CLI version and release stage (Developer Preview).",
    flags: "--version | -V",
  },
  {
    cat: "env",
    catLabel: "Environment & Setup",
    cmd: "pingnative doctor",
    desc: "Audits host OS/arch, SDK location, Node.js, npm, Rust, Cargo, native C++ build tools, PATH status, installed Rust targets, and optional Android/iOS tools.",
    flags: "No flags required",
  },
  {
    cat: "env",
    catLabel: "Environment & Setup",
    cmd: "pingnative setup",
    desc: "Detects missing Node.js LTS or Rust toolchains, installs them into isolated locations with SHA-256 verification, installs the SDK, configures PATH idempotently, and runs verification.",
    flags: "Non-interactive user-level setup",
  },
  {
    cat: "env",
    catLabel: "Environment & Setup",
    cmd: "pingnative update",
    desc: "Updates the installed PingNative CLI and SDK payload to match the current release.",
    flags: "Preserves existing user toolchains",
  },
  {
    cat: "env",
    catLabel: "Environment & Setup",
    cmd: "pingnative repair",
    desc: "Re-verifies and repairs the PingNative SDK, CLI binary, and PATH configuration.",
    flags: "Idempotent repair",
  },
  {
    cat: "env",
    catLabel: "Environment & Setup",
    cmd: "pingnative uninstall",
    desc: "Removes PingNative CLI, SDK, and PingNative PATH entries without touching other tools.",
    flags: "Clean user-level removal",
  },
  {
    cat: "env",
    catLabel: "Environment & Setup",
    cmd: "pingnative info",
    desc: "Displays PingNative CLI version, host OS/arch, target list, compiler IR mode, and renderer details.",
    flags: "No flags required",
  },
  {
    cat: "env",
    catLabel: "Environment & Setup",
    cmd: "pingnative devices",
    desc: "Lists connected Android (adb) devices and available Apple iOS Simulators.",
    flags: "No flags required",
  },
  {
    cat: "inspect",
    catLabel: "Inspect & Migrate",
    cmd: "pingnative check --app ./my-app",
    desc: "Runs TypeScript semantic validation and scans Next.js/React routes for native AOT compatibility. Exits non-zero if unsupported constructs are found.",
    flags: "--app <path>  --json  --skip-typecheck",
  },
  {
    cat: "inspect",
    catLabel: "Inspect & Migrate",
    cmd: "pingnative inspect --app ./my-app --json",
    desc: "Outputs the full compatibility and route inspection report without failing on unsupported constructs.",
    flags: "--app <path>  --json",
  },
  {
    cat: "inspect",
    catLabel: "Inspect & Migrate",
    cmd: "pingnative routes --app ./my-app",
    desc: "Discovers and prints all Next.js App Router pages and API routes in the application.",
    flags: "--app <path>",
  },
  {
    cat: "inspect",
    catLabel: "Inspect & Migrate",
    cmd: "pingnative deps check --app ./my-app",
    desc: "Audits package.json NPM dependencies against PingNative's direct AOT compiler and internal adapter support.",
    flags: "check | list | inspect <pkg> | report  --app <path>  --json",
  },
  {
    cat: "inspect",
    catLabel: "Inspect & Migrate",
    cmd: "pingnative migrate --app ./my-app --dry-run",
    desc: "Detects web-only patterns (such as localStorage) and applies reversible migrations with conflict detection and rollback support.",
    flags: "--app <path>  --dry-run  --apply --yes  --revert [--force]  --json",
  },
  {
    cat: "inspect",
    catLabel: "Inspect & Migrate",
    cmd: "pingnative docs-matrix",
    desc: "Generates the Markdown capability matrix of PingNative native modules and platform support.",
    flags: "Outputs Markdown to stdout",
  },
  {
    cat: "dev",
    catLabel: "Dev & Test",
    cmd: "pingnative dev desktop --app ./my-app",
    desc: "Compiles and launches a native desktop preview window (macOS AppKit, Windows Win32, or Linux X11/Wayland) with live reload and optional Next.js API server.",
    flags: "desktop | macos | windows | linux | android | ios  --app <path>  -d <device-id>  --abi <list>  --js-semantics <legacy|heap>",
  },
  {
    cat: "dev",
    catLabel: "Dev & Test",
    cmd: "pingnative dev android --app ./my-app",
    desc: "Builds the native Android runtime, installs to emulator/device via adb, sets up adb reverse for local API routes, and streams live updates.",
    flags: "-d <serial>  --abi arm64-v8a,x86_64",
  },
  {
    cat: "dev",
    catLabel: "Dev & Test",
    cmd: "pingnative bench --app ./my-app --with-aot-build",
    desc: "Measures layout, display-list, and AOT compilation/build performance metrics.",
    flags: "--app <path>  --json  --with-aot-build",
  },
  {
    cat: "dev",
    catLabel: "Dev & Test",
    cmd: "pingnative test --app ./my-app",
    desc: "Runs PingNative differential and semantic parity tests against Node.js reference execution.",
    flags: "--app <path>  --js-semantics <legacy|heap>",
  },
  {
    cat: "build",
    catLabel: "Build & Package",
    cmd: "pingnative compile --app ./my-app --out ./out",
    desc: "Compiles TSX/TS routes into generated Rust AOT source without running final platform packaging.",
    flags: "--app <path>  --out <dir>  --skip-typecheck  --js-semantics <legacy|heap>",
  },
  {
    cat: "build",
    catLabel: "Build & Package",
    cmd: "pingnative build macos --app ./my-app --release --dmg",
    desc: "Builds a standalone native macOS .app bundle and optional .dmg disk image with optional codesign and notarization.",
    flags: "--release  --arch arm64|x86_64|universal  --dmg  --sign <id>  --notarize",
  },
  {
    cat: "build",
    catLabel: "Build & Package",
    cmd: "pingnative build windows --app ./my-app --release",
    desc: "Compiles a standalone Windows native .exe using Direct2D/GDI+ without WebView2 or Node.js.",
    flags: "--release  --arch x86_64|arm64  --skip-typecheck",
  },
  {
    cat: "build",
    catLabel: "Build & Package",
    cmd: "pingnative build linux --app ./my-app --release --deb --rpm",
    desc: "Compiles a standalone Linux ELF binary and optionally packages .deb, .rpm, or AppImage artifacts.",
    flags: "--release  --deb  --rpm  --appimage  --skip-typecheck",
  },
  {
    cat: "build",
    catLabel: "Build & Package",
    cmd: "pingnative build android --app ./my-app --release --aab",
    desc: "Compiles multi-ABI native Android libraries and packages an APK or Play Store AAB.",
    flags: "--release  --abi arm64-v8a,x86_64,armeabi-v7a  --aab",
  },
  {
    cat: "build",
    catLabel: "Build & Package",
    cmd: "pingnative build ios --app ./my-app --release --arch sim",
    desc: "Compiles a native iOS binary and Xcode bundle for iOS Simulator or physical device (.ipa).",
    flags: "--release  --arch device|sim  --ipa  --sign <id>",
  },
  {
    cat: "build",
    catLabel: "Build & Package",
    cmd: "pingnative clean --app ./my-app",
    desc: "Removes cached .pingnative build artifacts inside the target application directory.",
    flags: "--app <path>",
  },
  {
    cat: "installer",
    catLabel: "Setup GUI App",
    cmd: "pingnative-setup",
    desc: "Launches the native desktop graphical installer (built on PingEngine, zero WebView) to inspect dependencies, install missing toolchains, configure PATH, repair, or uninstall.",
    flags: "No arguments launches GUI",
  },
  {
    cat: "installer",
    catLabel: "Setup GUI App",
    cmd: "pingnative-setup --check",
    desc: "Runs non-interactive environment detection and prints ready/pending status for Node.js, npm, Rust, Cargo, native build tools, CLI, SDK, and PATH.",
    flags: "--check | --install | --repair | --update | --uninstall | --stage-sdk <repo> <out>",
  },
];
