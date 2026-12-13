"use client";

import { useMemo, useState } from "react";
import {
  CATEGORIES,
  COMMANDS,
  INSTALLER_PLATFORMS,
  type CommandCategory,
} from "./data/commands";

const PIPELINE_STEPS = [
  "Next.js / React / TSX",
  "PingRouter & PingCompiler (IR + Rust AOT)",
  "PingRuntime + PingCSS",
  "PingRenderer (Direct2D / CoreGraphics / Cairo + Mobile)",
  "Native Binary (.exe / .app / ELF / .apk / .ipa)",
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<"all" | CommandCategory>("all");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMANDS.filter((item) => {
      if (activeCat !== "all" && item.cat !== activeCat) return false;
      if (!q) return true;
      return (
        item.cmd.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.flags.toLowerCase().includes(q) ||
        item.catLabel.toLowerCase().includes(q)
      );
    });
  }, [query, activeCat]);

  async function copyCommand(cmd: string) {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => setCopiedCmd((cur) => (cur === cmd ? null : cur)), 1200);
    } catch {
      setCopiedCmd(null);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-xs font-extrabold text-white">
              PN
            </div>
            <span className="font-bold tracking-tight text-slate-900">PingNative</span>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
              v0.1.0-alpha.5 · Developer Preview
            </span>
          </div>
          <nav className="flex flex-wrap gap-5 text-sm font-medium text-slate-600">
            <a className="hover:text-slate-950" href="#architecture">
              How It Works
            </a>
            <a className="hover:text-slate-950" href="#install">
              Installers
            </a>
            <a className="hover:text-slate-950" href="#commands">
              CLI Reference
            </a>
            <a className="hover:text-slate-950" href="#docs">
              Docs
            </a>
            <a
              className="hover:text-slate-950"
              href="https://github.com/pingdart/PingNetive"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5">
        <section className="border-b border-slate-200 py-16">
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            Zero WebView · Zero Embedded JS Engine · Rust / LLVM AOT
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Standard React &amp; Next.js.
            <br />
            Compiled to Real Native Apps.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            PingNative compiles TypeScript, TSX, Tailwind CSS, and standard NPM dependencies
            directly into standalone native machine code for Windows, macOS, Linux, Android, and
            iOS while preserving your Next.js web build.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#commands"
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700"
            >
              Explore All CLI Commands
            </a>
            <a
              href="#install"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              Download / Setup Guide
            </a>
            <a
              href="https://github.com/pingdart/PingNetive"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              View Repository
            </a>
          </div>
        </section>

        <section id="architecture" className="border-b border-slate-200 py-12">
          <h2 className="text-2xl font-bold text-slate-950">How PingNative Works</h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Node.js is used only at development/build time. Shipped native binaries contain zero
            WebKit, V8, Hermes, or JavaScriptCore.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {PIPELINE_STEPS.map((step, i) => (
              <div key={step} className="flex items-center gap-2.5">
                <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-2xs">
                  {step}
                </div>
                {i < PIPELINE_STEPS.length - 1 && (
                  <span className="font-bold text-slate-400">&rarr;</span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
              <h3 className="font-semibold text-slate-900">Native Desktop UX</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Platform-parity hover cursors (pointer, I-beam, default), page &amp; input text
                selection, Copy/Cut/Paste/Select All, and native OS shortcuts.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
              <h3 className="font-semibold text-slate-900">Legacy &amp; Heap JS Semantics</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Choose default{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-blue-700">
                  --js-semantics legacy
                </code>{" "}
                or opt-in{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-blue-700">
                  --js-semantics heap
                </code>{" "}
                for reference-identity objects, closures, and collections.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
              <h3 className="font-semibold text-slate-900">Self-Contained SDK</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Installed PingNative resolves crates and platform templates from your SDK directory
                without needing the original Git repository.
              </p>
            </div>
          </div>
        </section>

        <section id="install" className="border-b border-slate-200 py-12">
          <h2 className="text-2xl font-bold text-slate-950">
            Developer Setup &amp; Platform Installers
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-blue-700">
              pingnative-setup
            </code>{" "}
            detects your OS, Node.js LTS, npm, Rust/Cargo, and native build tools, installs missing
            toolchains with SHA-256 verification, and configures PATH idempotently.
          </p>
          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="border-b border-slate-200 px-4 py-3 font-semibold">Platform</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-semibold">
                    Installer Package
                  </th>
                  <th className="border-b border-slate-200 px-4 py-3 font-semibold">
                    Default Install Root
                  </th>
                  <th className="border-b border-slate-200 px-4 py-3 font-semibold">CLI Path</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-semibold">
                    Native Build Tools
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-600">
                {INSTALLER_PLATFORMS.map((row) => (
                  <tr key={row.platform}>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.platform}</td>
                    <td className="px-4 py-3 font-mono text-xs text-blue-700">{row.pkg}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">{row.root}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">{row.cli}</td>
                    <td className="px-4 py-3 text-xs">{row.tools}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="commands" className="border-b border-slate-200 py-12">
          <h2 className="text-2xl font-bold text-slate-950">Complete CLI Command Reference</h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Every{" "}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-blue-700">
              pingnative
            </code>{" "}
            and{" "}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-blue-700">
              pingnative-setup
            </code>{" "}
            command, how it works, and all supported flags.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter commands (e.g. build, doctor, setup, migrate, android, heap)..."
              className="min-w-[240px] flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => {
                const active = activeCat === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveCat(c.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-3.5 md:grid-cols-2">
            {filteredCommands.map((item) => (
              <article
                key={item.cmd}
                className="flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    {item.catLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyCommand(item.cmd)}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-500 hover:text-blue-700"
                  >
                    {copiedCmd === item.cmd ? "Copied!" : "Copy"}
                  </button>
                </div>
                <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900">
                  <code>{item.cmd}</code>
                </pre>
                <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
                <div className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Options:</span>{" "}
                  <code className="font-mono text-blue-700">{item.flags}</code>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="docs" className="border-b border-slate-200 py-12">
          <h2 className="text-2xl font-bold text-slate-950">Repository Documentation</h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Markdown guides and verification ledgers stored in the repository.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "CLI Reference",
                path: "docs/CLI_REFERENCE.md",
                desc: "Complete CLI command and flag specification.",
              },
              {
                title: "Installation Guide",
                path: "docs/INSTALLATION.md",
                desc: "Platform packages, toolchains, PATH setup, and mobile SDKs.",
              },
              {
                title: "Installer Architecture",
                path: "docs/INSTALLER_ARCHITECTURE.md",
                desc: "Shared Rust setup core, SHA-256 verification, and CI matrix.",
              },
              {
                title: "Compatibility Matrix",
                path: "COMPATIBILITY.md",
                desc: "React/Next.js APIs, TypeScript features, and platform parity.",
              },
            ].map((doc) => (
              <div
                key={doc.path}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
              >
                <h3 className="font-semibold text-slate-900">{doc.title}</h3>
                <p className="mt-1 font-mono text-xs text-blue-700">{doc.path}</p>
                <p className="mt-2 text-sm text-slate-600">{doc.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 py-10 text-xs text-slate-500">
          <span>PingNative v0.1.0-alpha.5 (Developer Preview) · MIT License</span>
          <a
            href="https://github.com/pingdart/PingNetive"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            github.com/pingdart/PingNetive
          </a>
        </footer>
      </main>
    </div>
  );
}
