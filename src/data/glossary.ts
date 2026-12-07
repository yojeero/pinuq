export type GlossaryCategory =
  | "Linux & WM"
  | "Boot & Firmware"
  | "Virtualization"
  | "DevOps & CLI"
  | "Web & Frameworks"
  | "Editor & Tooling"
  | "Hardware & Retro"
  | "Storage & Filesystems";

export interface RawGlossaryTerm {
  id: string;
  name: string;
  letter: string;
  fullName: string;
  category: GlossaryCategory;
  definition: string;
  aliases?: string[];
  postIds: string[];
}

export interface GlossaryPostRef {
  id: string;
  title: string;
  url: string;
  date?: string;
  excerpt?: string;
}

export interface IndexedGlossaryTerm extends Omit<RawGlossaryTerm, "postIds"> {
  posts: GlossaryPostRef[];
  mentionCount: number;
}

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  "Linux & WM",
  "Boot & Firmware",
  "Virtualization",
  "DevOps & CLI",
  "Web & Frameworks",
  "Editor & Tooling",
  "Hardware & Retro",
  "Storage & Filesystems",
];

export const RAW_GLOSSARY_TERMS: RawGlossaryTerm[] = [
  // # (Numeric)
  {
    id: "6502-cpu",
    name: "6502",
    letter: "#",
    fullName: "MOS Technology 6502 8-Bit Microprocessor",
    category: "Hardware & Retro",
    definition:
      "Iconic 8-bit central processing unit introduced in 1975 featuring a 16-bit address bus and low transistor count. Powered computing legends including the Apple II, Commodore 64, BBC Micro, and Nintendo Entertainment System.",
    aliases: ["MOS 6502", "65C02", "MOS Technology 6502"],
    postIds: ["laser128"],
  },
  {
    id: "2fa",
    name: "2FA",
    letter: "#",
    fullName: "Two-Factor Authentication",
    category: "DevOps & CLI",
    definition:
      "An identity verification security control requiring two distinct credentials—such as a cryptographic SSH key or password combined with a hardware security token or TOTP code—before authorizing privileged access.",
    aliases: ["Two-Factor Auth", "Multi-Factor Authentication", "MFA"],
    postIds: ["git-fast"],
  },

  // A
  {
    id: "acpi",
    name: "ACPI",
    letter: "A",
    fullName: "Advanced Configuration and Power Interface",
    category: "Boot & Firmware",
    definition:
      "An open industry standard enabling operating system kernels to discover motherboard components, arbitrate hardware devices, and manage CPU power states (C-states/P-states) and thermal zones.",
    aliases: ["ACPI Tables", "DSDT"],
    postIds: ["multi-usb", "usb-qemu"],
  },
  {
    id: "alacritty",
    name: "Alacritty",
    letter: "A",
    fullName: "GPU-Accelerated Terminal Emulator",
    category: "Editor & Tooling",
    definition:
      "A minimalist, cross-platform terminal emulator written in Rust that leverages OpenGL hardware rendering for high throughput, low latency, and portable YAML/TOML configuration.",
    aliases: ["alacritty.toml"],
    postIds: ["sway-latte"],
  },
  {
    id: "arch-linux",
    name: "Arch Linux",
    letter: "A",
    fullName: "Rolling-Release Linux Distribution",
    category: "Linux & WM",
    definition:
      "An independently developed x86-64 general-purpose Linux distribution adhering to simplicity, modernism, and pragmatism. Features a rolling-release model powered by the pacman package manager.",
    aliases: ["Arch", "ArchLinux", "pacman"],
    postIds: [
      "bspwm-cobalt",
      "bspwm-paper",
      "sway-latte",
      "hlwm-turbo",
      "mango-astro",
    ],
  },
  {
    id: "astro",
    name: "Astro",
    letter: "A",
    fullName: "Content-First Web Architecture Framework",
    category: "Web & Frameworks",
    definition:
      "Modern web architecture framework engineered for content-rich websites. Utilizes Islands Architecture to render static HTML by default and hydrate interactive UI components strictly on-demand.",
    aliases: ["Astro.js", "Astro 7"],
    postIds: ["mango-astro"],
  },

  // B
  {
    id: "bash",
    name: "Bash",
    letter: "B",
    fullName: "Bourne-Again Shell",
    category: "DevOps & CLI",
    definition:
      "The default command-line interpreter and scripting language for GNU systems and Unix environments, offering programmable command completion, job control, and parameter expansions.",
    aliases: ["GNU Bash", "sh", "/bin/bash"],
    postIds: ["git-fast", "bspwm-cobalt"],
  },
  {
    id: "bios",
    name: "BIOS",
    letter: "B",
    fullName: "Basic Input/Output System",
    category: "Boot & Firmware",
    definition:
      "Legacy 16-bit motherboard firmware interface used in IBM PC-compatibles to perform POST hardware tests and bootstrap operating systems from sector zero (MBR) into real mode memory.",
    aliases: ["Legacy BIOS", "PC BIOS"],
    postIds: ["multi-usb", "usb-qemu"],
  },
  {
    id: "bootloader",
    name: "Bootloader",
    letter: "B",
    fullName: "Initial System Boot Execution Manager",
    category: "Boot & Firmware",
    definition:
      "A small piece of firmware-invoked machine code responsible for loading the kernel image and initial RAM disk (initramfs) into memory and transferring CPU control to the operating system.",
    aliases: ["Bootstrap Loader", "Boot Manager"],
    postIds: ["multi-usb"],
  },
  {
    id: "bspwm",
    name: "BSPWM",
    letter: "B",
    fullName: "Binary Space Partitioning Window Manager",
    category: "Linux & WM",
    definition:
      "A lightweight tiling window manager for X11 that structures window trees as the leaves of a binary tree. Controlled purely through external client IPC commands via bspc and sxhkd.",
    aliases: ["bspc", "bspwmrc"],
    postIds: ["bspwm-cobalt", "bspwm-paper"],
  },

  // C
  {
    id: "cpp",
    name: "C++",
    letter: "C",
    fullName: "High-Performance Compiled Systems Language",
    category: "Editor & Tooling",
    definition:
      "Statically typed, compiled systems programming language offering low-level memory manipulation along with high-level abstractions, object-oriented paradigms, and template metaprogramming.",
    aliases: ["Modern C++", "C++20", "CPP"],
    postIds: ["notepad4"],
  },
  {
    id: "chroot",
    name: "Chroot",
    letter: "C",
    fullName: "Change Root Filesystem Jail",
    category: "Virtualization",
    definition:
      "A Unix kernel system call and userspace command that changes the perceived filesystem root directory for the current running process and its child processes, isolating dependencies.",
    aliases: ["arch-chroot", "jail"],
    postIds: ["usb-qemu", "multi-usb"],
  },
  {
    id: "ci-cd",
    name: "CI/CD",
    letter: "C",
    fullName: "Continuous Integration & Continuous Delivery",
    category: "DevOps & CLI",
    definition:
      "Software engineering automation methodology combining automated linting, test suites, container builds, and deterministic deployments to ensure rapid and reliable software releases.",
    aliases: ["GitHub Actions", "Pipelines"],
    postIds: ["git-fast"],
  },
  {
    id: "color-scheme",
    name: "Color Scheme",
    letter: "C",
    fullName: "Syntax Highlighting & Interface Palette",
    category: "Editor & Tooling",
    definition:
      "A harmonious arrangement of color hex values and text tokens designed to highlight programming keywords, strings, variables, and chrome elements for cognitive clarity and reduced visual strain.",
    aliases: ["Theme", "TextMate Theme", "tmTheme"],
    postIds: ["sublime", "vscode", "notepad4"],
  },
  {
    id: "css",
    name: "CSS",
    letter: "C",
    fullName: "Cascading Style Sheets",
    category: "Web & Frameworks",
    definition:
      "Stylesheet language used to describe the visual presentation, responsive layout, animations, typography, and variable tokens of documents structured in HTML or XML.",
    aliases: ["CSS3", "Modern CSS"],
    postIds: ["mango-astro"],
  },

  // D
  {
    id: "defrag",
    name: "Defrag",
    letter: "D",
    fullName: "File Defragmentation & Extent Consolidation",
    category: "Storage & Filesystems",
    definition:
      "The storage maintenance routine of rearranging physically fragmented data clusters across spinning platters or flash filesystems into contiguous disk sectors for direct sequential reading.",
    aliases: ["Defragmentation", "Contiguous Sectors"],
    postIds: ["multi-usb"],
  },
  {
    id: "dmenu",
    name: "Dmenu",
    letter: "D",
    fullName: "Dynamic Application Menu for X11",
    category: "Linux & WM",
    definition:
      "Fast, lightweight dynamic menu originally developed for dwm. Reads standard input stream line-by-line and generates a filterable horizontal list of executable binaries.",
    aliases: ["dmenu_run"],
    postIds: ["bspwm-cobalt", "hlwm-turbo"],
  },
  {
    id: "dotfiles",
    name: "Dotfiles",
    letter: "D",
    fullName: "User Environment Configuration Repositories",
    category: "Linux & WM",
    definition:
      "Hidden configuration files and shell scripts stored in Unix user home folders (`~/.config/*`, `~/.bashrc`), typically version-controlled in Git to reproduce personalized desktop environments.",
    aliases: [".dotfiles", "rice", "unixporn"],
    postIds: [
      "bspwm-cobalt",
      "bspwm-paper",
      "sway-latte",
      "hlwm-turbo",
      "mango-astro",
    ],
  },

  // E
  {
    id: "efi",
    name: "EFI",
    letter: "E",
    fullName: "Extensible Firmware Interface",
    category: "Boot & Firmware",
    definition:
      "The foundational specification created by Intel to modernize the legacy PC BIOS boot interface, introducing standard FAT-formatted EFI System Partitions (ESP) and relocatable binary loaders.",
    aliases: ["EFI System Partition", "ESP"],
    postIds: ["multi-usb"],
  },
  {
    id: "emulation",
    name: "Emulation",
    letter: "E",
    fullName: "Hardware Architecture Instruction Emulation",
    category: "Virtualization",
    definition:
      "The technique of using software execution loops to completely simulate foreign central processing units (e.g. 6502, x86) and peripheral hardware buses on an entirely different host platform.",
    aliases: ["Hardware Emulator", "Binary Translation"],
    postIds: ["usb-qemu", "laser128"],
  },
  {
    id: "ext4",
    name: "Ext4",
    letter: "E",
    fullName: "Fourth Extended Filesystem",
    category: "Storage & Filesystems",
    definition:
      "The standard journaled Linux filesystem offering high scalability, extent-based block mapping, multiblock allocation, delayed allocation, and resilient metadata checksumming.",
    aliases: ["ext4fs"],
    postIds: ["multi-usb"],
  },

  // F
  {
    id: "fat32",
    name: "FAT32",
    letter: "F",
    fullName: "File Allocation Table 32-Bit",
    category: "Storage & Filesystems",
    definition:
      "Universal filesystem introduced with Windows 95 OSR2, natively supported by all major operating systems and UEFI firmware boot environments, subject to a 4 GiB single-file limit.",
    aliases: ["MS-DOS FAT32", "VFAT"],
    postIds: ["multi-usb"],
  },
  {
    id: "firmware",
    name: "Firmware",
    letter: "F",
    fullName: "Permanent Low-Level Device Software",
    category: "Boot & Firmware",
    definition:
      "Semi-permanent program code programmed directly into non-volatile flash or ROM chips that coordinates low-level hardware control, register initialization, and peripheral arbitration.",
    aliases: ["Microcode", "Option ROM"],
    postIds: ["multi-usb", "laser128"],
  },
  {
    id: "font",
    name: "Font",
    letter: "F",
    fullName: "Typography & Monospaced Coding Glyphs",
    category: "Editor & Tooling",
    definition:
      "Digital vector and bitmap typography files (JetBrains Mono, Pier Sans, Playfair) calibrated with distinct glyph distinctions, programming ligatures, and fixed-width alignment for terminal and code editors.",
    aliases: ["Monospace Font", "TrueType", "WOFF2"],
    postIds: ["notepad4", "sublime", "vscode"],
  },

  // G
  {
    id: "git",
    name: "Git",
    letter: "G",
    fullName: "Distributed Version Control System",
    category: "DevOps & CLI",
    definition:
      "A high-speed, cryptographically hashed distributed revision control system designed by Linus Torvalds, treating repository snapshots as directed acyclic graphs of immutable commit trees.",
    aliases: ["git-scm", "vcs"],
    postIds: ["git-fast", "git-gitignore"],
  },
  {
    id: "gitignore",
    name: "Gitignore",
    letter: "G",
    fullName: "Repository File Untracking Rules",
    category: "DevOps & CLI",
    definition:
      "A pattern specification text file instructing Git which generated build artifacts, temporary cache files, local configuration secrets, and operating system metadata to exclude from versioning.",
    aliases: [".gitignore", "exclude patterns"],
    postIds: ["git-gitignore"],
  },
  {
    id: "grub",
    name: "GRUB",
    letter: "G",
    fullName: "Grand Unified Bootloader",
    category: "Boot & Firmware",
    definition:
      "A flexible, multiboot-compliant system bootloader capable of dynamically loading Linux kernels, chainloading Windows boot managers, parsing filesystems, and displaying interactive graphical menus.",
    aliases: ["GRUB 2", "grub-install", "grub.cfg"],
    postIds: ["multi-usb"],
  },
  {
    id: "gruvbox",
    name: "Gruvbox",
    letter: "G",
    fullName: "Retro Groove Warm Color Palette",
    category: "Linux & WM",
    definition:
      "A heavily popular retro-inspired warm color scheme designed by Pavel Pertsev for vim, terminals, and window managers. Features comforting earthy tones and gentle contrast.",
    aliases: ["gruvbox-dark", "gruvbox-light"],
    postIds: [
      "bspwm-cobalt",
      "bspwm-paper",
      "sway-latte",
      "hlwm-turbo",
      "mango-astro",
    ],
  },

  // H
  {
    id: "hardware",
    name: "Hardware",
    letter: "H",
    fullName: "Physical Electronic Computing Machinery",
    category: "Hardware & Retro",
    definition:
      "The physical tangible components of an electronic computation system including microprocessors, logic gates, memory buses, drive controllers, discrete boards, and mechanical chassis.",
    aliases: ["Microarchitecture", "Silicon"],
    postIds: ["laser128"],
  },
  {
    id: "herbstluftwm",
    name: "Herbstluftwm",
    letter: "H",
    fullName: "Manual Tiling Window Manager for X11",
    category: "Linux & WM",
    definition:
      "A manual tiling window manager for X11 where workspaces are split recursively into frames containing client windows. Controlled at runtime using client scripts calling herbstclient.",
    aliases: ["hlwm", "herbstclient"],
    postIds: ["hlwm-turbo"],
  },
  {
    id: "hypervisor",
    name: "Hypervisor",
    letter: "H",
    fullName: "Virtual Machine Monitor & Arbitrator",
    category: "Virtualization",
    definition:
      "A layer of system software, firmware, or hardware virtualization extensions (Type 1 bare-metal or Type 2 hosted) that creates and supervises isolated guest virtual machine environments.",
    aliases: ["VMM", "Virtual Machine Monitor"],
    postIds: ["usb-qemu"],
  },

  // I
  {
    id: "ide",
    name: "IDE",
    letter: "I",
    fullName: "Integrated Development Environment",
    category: "Editor & Tooling",
    definition:
      "A comprehensive software suite combining code editing, automated syntax diagnostics, compiler tools, intelligent code completion, debugger orchestration, and terminal integration.",
    aliases: ["Development Environment"],
    postIds: ["vscode"],
  },
  {
    id: "init",
    name: "Init",
    letter: "I",
    fullName: "Userspace Process Initialization Daemon",
    category: "Linux & WM",
    definition:
      "The first userspace process (PID 1) executed by the Linux kernel during startup, tasked with orchestrating system daemons, mounting filesystems, and handling user login runlevels.",
    aliases: ["PID 1", "systemd", "OpenRC"],
    postIds: ["multi-usb"],
  },
  {
    id: "iso-image",
    name: "ISO Image",
    letter: "I",
    fullName: "Optical & Storage Disk Archive Format",
    category: "Storage & Filesystems",
    definition:
      "An uncompressed sector-by-sector binary copy of an entire disk volume formatted using ISO 9660 or UDF filesystems, widely used for distributing install media and live recovery operating systems.",
    aliases: [".iso", "Disk Image", "El Torito"],
    postIds: ["multi-usb", "usb-qemu"],
  },

  // J
  {
    id: "json",
    name: "JSON",
    letter: "J",
    fullName: "JavaScript Object Notation Data Format",
    category: "Web & Frameworks",
    definition:
      "Universal lightweight text-based data interchange format based on JavaScript object syntax. Features strict key-value pairs, nested arrays, booleans, numbers, and strings.",
    aliases: [".json", "JSON Schema"],
    postIds: ["vscode"],
  },

  // K
  {
    id: "kanagawa",
    name: "Kanagawa",
    letter: "K",
    fullName: "Ink-Inspired Japanese Aesthetic Theme",
    category: "Linux & WM",
    definition:
      "An evocative dark theme inspired by the woodblock painting 'The Great Wave off Kanagawa' by Katsushika Hokusai, balancing desaturated ink tones with warm autumn highlights.",
    aliases: ["kanagawa-wave", "kanagawa-dragon"],
    postIds: ["hlwm-turbo"],
  },
  {
    id: "kernel",
    name: "Kernel",
    letter: "K",
    fullName: "Core Operating System Supervisor",
    category: "Linux & WM",
    definition:
      "The foundational core software layer of an operating system holding complete hardware authority, mediating CPU scheduling, memory virtual addressing, device drivers, and system calls.",
    aliases: ["Linux Kernel", "vmlinuz"],
    postIds: ["multi-usb", "usb-qemu"],
  },
  {
    id: "kvm",
    name: "KVM",
    letter: "K",
    fullName: "Kernel-Based Virtual Machine",
    category: "Virtualization",
    definition:
      "A mainline Linux kernel module that transforms the host Linux kernel into a Type-1 hypervisor utilizing Intel VT-x and AMD-V hardware-assisted virtualization extensions.",
    aliases: ["Linux KVM", "/dev/kvm"],
    postIds: ["usb-qemu"],
  },

  // L
  {
    id: "laser-128",
    name: "Laser 128",
    letter: "L",
    fullName: "Apple IIc Compatible 8-Bit Microcomputer",
    category: "Hardware & Retro",
    definition:
      'A reverse-engineered 8-bit home microcomputer created by VTech in the mid-1980s. Achieved legally clean-room Apple IIc compatibility, featuring a 6502 CPU, built-in 5.25" floppy drive, and expansion port.',
    aliases: ["VTech Laser 128", "Laser 128EX"],
    postIds: ["laser128"],
  },
  {
    id: "linux",
    name: "Linux",
    letter: "L",
    fullName: "Unix-Like Monolithic Kernel Operating System",
    category: "Linux & WM",
    definition:
      "The ubiquitous open-source Unix-like monolithic operating system kernel conceived by Linus Torvalds, powering everything from supercomputers and cloud infrastructure to custom minimalist workstations.",
    aliases: ["GNU/Linux"],
    postIds: [
      "bspwm-cobalt",
      "bspwm-paper",
      "sway-latte",
      "hlwm-turbo",
      "mango-astro",
      "multi-usb",
    ],
  },

  // M
  {
    id: "mbr",
    name: "MBR",
    letter: "M",
    fullName: "Master Boot Record",
    category: "Boot & Firmware",
    definition:
      "The 512-byte first sector (LBA 0) of a partitioned data storage device. Stores bootstrap machine instructions, disk signature, and the classical four primary partition descriptors.",
    aliases: ["Sector 0", "Legacy MBR"],
    postIds: ["multi-usb"],
  },
  {
    id: "mdx",
    name: "MDX",
    letter: "M",
    fullName: "Markdown with Embedded Interactive Components",
    category: "Web & Frameworks",
    definition:
      "An authorable format combining traditional Markdown content with embedded JSX and Astro component syntax, allowing rich interactive UI widgets to reside directly within blog articles.",
    aliases: [".mdx", "Markdown Component"],
    postIds: ["mango-astro"],
  },
  {
    id: "multiboot",
    name: "Multiboot",
    letter: "M",
    fullName: "Multiple OS Boot Architecture",
    category: "Boot & Firmware",
    definition:
      "Firmware and filesystem design enabling a single portable storage medium to store, chainload, and boot diverse independent OS images, WinPE recovery utilities, and Linux live systems.",
    aliases: ["Multiboot USB", "Ventoy", "Grub4dos"],
    postIds: ["multi-usb", "usb-qemu"],
  },

  // N
  {
    id: "notepad4",
    name: "Notepad4",
    letter: "N",
    fullName: "Lightweight Modern C++ Text and Code Editor",
    category: "Editor & Tooling",
    definition:
      "A fast, modern Windows text editor rewritten in modern C++ based on Scintilla. Features lightweight memory footprints, syntax highlighting, code folding, and regex find-and-replace.",
    aliases: ["Notepad4 Editor", "Scintilla Editor"],
    postIds: ["notepad4"],
  },
  {
    id: "ntfs",
    name: "NTFS",
    letter: "N",
    fullName: "New Technology File System",
    category: "Storage & Filesystems",
    definition:
      "Microsoft's proprietary journaling filesystem featuring 64-bit cluster addressing, access control security descriptors (ACLs), alternate data streams, transparent compression, and transaction logging.",
    aliases: ["Windows NTFS"],
    postIds: ["multi-usb"],
  },
  {
    id: "nvme",
    name: "NVMe",
    letter: "N",
    fullName: "Non-Volatile Memory Express Protocol",
    category: "Storage & Filesystems",
    definition:
      "High-speed host controller interface and storage protocol architected explicitly for solid-state drives over PCIe lanes, supporting parallel queues and low latency operations.",
    aliases: ["PCIe NVMe", "NVM Express"],
    postIds: ["multi-usb"],
  },

  // O
  {
    id: "open-source",
    name: "Open Source",
    letter: "O",
    fullName: "Publicly Inspectable Source Code Licensing",
    category: "DevOps & CLI",
    definition:
      "Software distribution philosophy where underlying human-readable source code is made freely available under permissive or copyleft licenses for public auditing, inspection, and community forks.",
    aliases: ["FOSS", "OSS", "Free Software"],
    postIds: ["notepad4", "bspwm-cobalt"],
  },
  {
    id: "osaka-dark",
    name: "Osaka Dark",
    letter: "O",
    fullName: "Solarized Contrast Dark Palette",
    category: "Linux & WM",
    definition:
      "A custom dark-mode aesthetic palette marrying solarized deep navy tones with vibrant neon citrus and green accents, designed for high contrast in programming environments.",
    aliases: ["Osaka Solarized", "Osaka Theme"],
    postIds: ["mango-astro"],
  },

  // P
  {
    id: "partition",
    name: "Partition",
    letter: "P",
    fullName: "Logically Segmented Storage Sector Block",
    category: "Storage & Filesystems",
    definition:
      "A contiguous sequence of data blocks on a storage device segregated by the drive's partition scheme (MBR or GPT) to host distinct, isolated filesystems or swap areas.",
    aliases: ["Partition Table", "Disk Slice"],
    postIds: ["multi-usb"],
  },
  {
    id: "pen-paper",
    name: "Pen and Paper",
    letter: "P",
    fullName: "Analog Archival Recording Medium",
    category: "Hardware & Retro",
    definition:
      "Timeless physical recording medium immune to bit rot, software depreciation, battery failure, or cloud vendor lock-in. Essential for intentional thinking, memory retention, and archival note-taking.",
    aliases: ["Analog Notes", "Stationery"],
    postIds: ["pen-paper"],
  },
  {
    id: "picom",
    name: "Picom",
    letter: "P",
    fullName: "Standalone Compositor for the X Window System",
    category: "Linux & WM",
    definition:
      "Lightweight standalone X11 compositor fork of Compton. Delivers hardware-accelerated GLX rendering, subtle window transparency, rounded corners, dual-kawase blur, and tear-free vsync.",
    aliases: ["Compton", "picom.conf"],
    postIds: ["bspwm-cobalt", "bspwm-paper"],
  },
  {
    id: "polybar",
    name: "Polybar",
    letter: "P",
    fullName: "Customizable Desktop Status Bar Tool",
    category: "Linux & WM",
    definition:
      "A fast and highly customizable status bar generator for X11 environments, providing modular widgets for workspace status, system monitors, CPU loads, date-time, and tray integrations.",
    aliases: ["polybar/config"],
    postIds: ["bspwm-cobalt", "bspwm-paper"],
  },
  {
    id: "powershell",
    name: "PowerShell",
    letter: "P",
    fullName: "Object-Oriented Task Automation Shell",
    category: "DevOps & CLI",
    definition:
      "A cross-platform task automation and configuration framework developed by Microsoft, consisting of a command-line shell with structured object pipelines and administrative cmdlets.",
    aliases: ["pwsh", "PowerShell 7", "Windows PowerShell"],
    postIds: ["usb-qemu", "multi-usb"],
  },

  // Q
  {
    id: "qemu",
    name: "QEMU",
    letter: "Q",
    fullName: "Quick Emulator & Hardware Virtualizer",
    category: "Virtualization",
    definition:
      "A fast, generic open-source machine emulator and virtualizer capable of running unmanaged guest code directly on host CPUs via KVM/WHPX hypervisors or interpreting foreign architectures in software.",
    aliases: ["qemu-system-x86_64", "Quick Emulator"],
    postIds: ["usb-qemu", "multi-usb"],
  },

  // R
  {
    id: "ram",
    name: "RAM",
    letter: "R",
    fullName: "Random-Access Memory",
    category: "Hardware & Retro",
    definition:
      "Fast volatile computer memory providing uniform-time random access read and write operations directly to processor execution pipelines, clearing its stored states when powered down.",
    aliases: ["System Memory", "DRAM"],
    postIds: ["laser128", "usb-qemu"],
  },
  {
    id: "retrocomputing",
    name: "Retrocomputing",
    letter: "R",
    fullName: "Vintage Hardware & Software Preservation",
    category: "Hardware & Retro",
    definition:
      "The exploration, restoration, and active operation of historic microcomputer hardware, vintage chipsets, mechanical media, and vintage software systems from earlier eras of computing.",
    aliases: ["Vintage Computing", "Retro Hardware"],
    postIds: ["laser128", "pen-paper"],
  },
  {
    id: "rofi",
    name: "Rofi",
    letter: "R",
    fullName: "Window Switcher, App Launcher & Dmenu Replacement",
    category: "Linux & WM",
    definition:
      "An interactive window switcher, application runner, and dmenu replacement for X11 and Wayland. Provides fuzzy keyword filtering, versatile custom CSS-like theme syntax, and keybindings.",
    aliases: ["rofi-dmenu", "rasi theme"],
    postIds: ["bspwm-cobalt", "bspwm-paper"],
  },
  {
    id: "rom",
    name: "ROM",
    letter: "R",
    fullName: "Read-Only Memory Firmware Storage",
    category: "Hardware & Retro",
    definition:
      "Non-volatile semiconductor storage holding permanent boot instructions, hardware test routines, and built-in BASIC language interpreters that cannot be electronically overwritten in normal operation.",
    aliases: ["System ROM", "Mask ROM", "Firmware ROM"],
    postIds: ["laser128"],
  },

  // S
  {
    id: "scintilla",
    name: "Scintilla",
    letter: "S",
    fullName: "Source Code Editing Engine & Component",
    category: "Editor & Tooling",
    definition:
      "A mature, high-performance source code editing engine providing syntax styling, error indicators, line numbering, code folding, margin markers, and multi-caret editing primitives.",
    aliases: ["Scintilla Component", "SciTE"],
    postIds: ["notepad4"],
  },
  {
    id: "sublime-text",
    name: "Sublime Text",
    letter: "S",
    fullName: "Fast Code, Markup & Prose Text Editor",
    category: "Editor & Tooling",
    definition:
      "A responsive, GPU-accelerated desktop code editor praised for blazing fast file opening, custom regex syntax engines (.sublime-syntax), fuzzy command palettes, and Python plugin API.",
    aliases: ["Sublime", "Sublime Text 4"],
    postIds: ["sublime"],
  },
  {
    id: "sway",
    name: "Sway",
    letter: "S",
    fullName: "i3-Compatible Wayland Tiling Compositor",
    category: "Linux & WM",
    definition:
      "A tiling Wayland compositor engineered as a drop-in modern alternative to the i3 window manager. Configured via the same command language and built upon the wlroots compositor library.",
    aliases: ["swaywm", "wlroots"],
    postIds: ["sway-latte"],
  },
  {
    id: "sxhkd",
    name: "Sxhkd",
    letter: "S",
    fullName: "Simple X Hotkey Daemon",
    category: "Linux & WM",
    definition:
      "A tiny, lightweight X11 key daemon that listens for designated keyboard combinations and executes corresponding shell commands, adhering to the Unix single-responsibility philosophy.",
    aliases: ["sxhkdrc"],
    postIds: ["bspwm-cobalt", "bspwm-paper"],
  },
  {
    id: "ssh",
    name: "SSH",
    letter: "S",
    fullName: "Secure Shell Cryptographic Protocol",
    category: "DevOps & CLI",
    definition:
      "A cryptographic network protocol operating over port 22 enabling secure remote command-line login, file transfer (SFTP/SCP), and port forwarding across untrusted computer networks.",
    aliases: ["OpenSSH", "ssh-keygen"],
    postIds: ["git-fast"],
  },

  // T
  {
    id: "tailwind-css",
    name: "Tailwind CSS",
    letter: "T",
    fullName: "Utility-First CSS Styling Framework",
    category: "Web & Frameworks",
    definition:
      "A utility-first CSS framework providing composable atomic utility classes (flex, pt-4, text-center) directly inside markup templates to compose modern bespoke user interfaces without CSS bloat.",
    aliases: ["Tailwind v4", "@tailwindcss/vite"],
    postIds: ["mango-astro"],
  },
  {
    id: "tiling-wm",
    name: "Tiling WM",
    letter: "T",
    fullName: "Non-Overlapping Screen-Filling Window Manager",
    category: "Linux & WM",
    definition:
      "A desktop window management paradigm that arranges application windows into a non-overlapping grid or binary tree covering the full screen, maximizing workspace efficiency without mouse drag.",
    aliases: ["Tiling Window Manager", "Dynamic WM"],
    postIds: ["bspwm-cobalt", "sway-latte", "hlwm-turbo"],
  },
  {
    id: "theme",
    name: "Theme",
    letter: "T",
    fullName: "Visual Design Tokens & Aesthetic Styling",
    category: "Editor & Tooling",
    definition:
      "A comprehensive visual specification dictating background colors, accent contrast, typography styles, border radii, and syntax highlighting tones across an application or operating system.",
    aliases: ["UI Theme", "Color Palette"],
    postIds: ["vscode", "sublime", "bspwm-paper", "notepad4"],
  },

  // U
  {
    id: "uefi",
    name: "UEFI",
    letter: "U",
    fullName: "Unified Extensible Firmware Interface",
    category: "Boot & Firmware",
    definition:
      "Modern 64-bit firmware architecture succeeding legacy BIOS. Supports booting from large GPT drives (>2 TB), Secure Boot signature validation, graphical pre-boot setup menus, and EFI shell executables.",
    aliases: ["UEFI BIOS", "EFI 2.0"],
    postIds: ["multi-usb", "usb-qemu"],
  },
  {
    id: "usb",
    name: "USB",
    letter: "U",
    fullName: "Universal Serial Bus Standard",
    category: "Storage & Filesystems",
    definition:
      "The industry-standard peripheral bus protocol defining cables, connectors, and digital communication protocols for connection, power supply, and data transfer with flash drives and peripherals.",
    aliases: ["USB 3.0", "Flash Drive", "Thumb Drive"],
    postIds: ["multi-usb", "usb-qemu"],
  },

  // V
  {
    id: "vim",
    name: "Vim",
    letter: "V",
    fullName: "Ubiquitous Modal Terminal Text Editor",
    category: "Editor & Tooling",
    definition:
      "An improved modal text editor based on Bill Joy's Unix vi. Renowned for its efficient keyboard navigation grammar, composable motion commands, scriptable Vimscript engine, and ubiquitous presence.",
    aliases: ["Vi IMproved", "Neovim"],
    postIds: ["hlwm-turbo"],
  },
  {
    id: "virtualization",
    name: "Virtualization",
    letter: "V",
    fullName: "Hardware Resource Abstraction Layer",
    category: "Virtualization",
    definition:
      "The technique of decoupling physical computing hardware from software environments by creating software-based, isolated virtual representations of processors, storage, and networking devices.",
    aliases: ["Hardware Virtualization", "Compute Abstraction"],
    postIds: ["usb-qemu"],
  },
  {
    id: "vite",
    name: "Vite",
    letter: "V",
    fullName: "Next-Generation Frontend Build Tool",
    category: "Web & Frameworks",
    definition:
      "Modern frontend tooling built around native browser ES modules (ESM) and esbuild, delivering near-instant Hot Module Replacement (HMR) in development and Rollup-optimized production builds.",
    aliases: ["vite.config.ts"],
    postIds: ["mango-astro"],
  },
  {
    id: "vscode",
    name: "VSCode",
    letter: "V",
    fullName: "Visual Studio Code Extensible Development Platform",
    category: "Editor & Tooling",
    definition:
      "Cross-platform source code editor built with Electron by Microsoft. Integrates built-in Git support, Language Server Protocol (LSP) diagnostics, intelligent debugging, and an extensive extension ecosystem.",
    aliases: ["Visual Studio Code", "Code-OSS"],
    postIds: ["vscode"],
  },

  // W
  {
    id: "waybar",
    name: "Waybar",
    letter: "W",
    fullName: "Customizable Status Bar for Wayland Compositors",
    category: "Linux & WM",
    definition:
      "A highly customizable GTK-based status bar designed specifically for wlroots-based Wayland compositors (such as Sway and Hyprland), configured using clean JSON and CSS stylesheets.",
    aliases: ["Waybar GTK", "waybar.css"],
    postIds: ["sway-latte"],
  },
  {
    id: "wayland",
    name: "Wayland",
    letter: "W",
    fullName: "Modern Display Server Protocol for Unix Systems",
    category: "Linux & WM",
    definition:
      "A streamlined display server communication protocol that combines the roles of display server and window compositor. Eliminates legacy X11 architectural overhead and guarantees tear-free rendering.",
    aliases: ["Wayland Protocol", "wlroots"],
    postIds: ["sway-latte"],
  },
  {
    id: "wincontig",
    name: "WinContig",
    letter: "W",
    fullName: "Standalone File Defragmentation & ISO Alignment Utility",
    category: "Storage & Filesystems",
    definition:
      "A standalone Windows defragmentation utility created by Marco D'Amato to make specific ISO image files contiguous on disk sectors, ensuring successful hardware booting from multiboot USB drives.",
    aliases: ["WinContig64.exe", "Contiguous File Utility"],
    postIds: ["multi-usb"],
  },
  {
    id: "windows",
    name: "Windows",
    letter: "W",
    fullName: "Microsoft Windows Operating System",
    category: "Boot & Firmware",
    definition:
      "Proprietary graphical operating system platform developed by Microsoft, supporting legacy Win32 APIs, WinPE preinstallation runtimes, NTFS filesystems, and UEFI/MBR boot architectures.",
    aliases: ["Win10", "Win11", "Win32"],
    postIds: ["multi-usb", "notepad4", "usb-qemu"],
  },
  {
    id: "winpe",
    name: "WinPE",
    letter: "W",
    fullName: "Windows Preinstallation Environment",
    category: "Boot & Firmware",
    definition:
      "A lightweight, minimal Win32/Win64 operating system image loaded entirely into system RAM (ramdisk), used for hardware deployment, emergency diagnostics, and OS servicing.",
    aliases: ["WinPE Ramdisk", "boot.wim"],
    postIds: ["multi-usb"],
  },

  // X
  {
    id: "x11",
    name: "X11",
    letter: "X",
    fullName: "X Window System Network-Transparent Display Protocol",
    category: "Linux & WM",
    definition:
      "The network-transparent windowing system and protocol developed at MIT that powered Unix graphical desktops for decades, utilizing client-server separation for window rendering and input handling.",
    aliases: ["Xorg", "X Window System"],
    postIds: ["bspwm-cobalt", "hlwm-turbo"],
  },

  // Y
  {
    id: "yaml",
    name: "YAML",
    letter: "Y",
    fullName: "Human-Friendly Data Serialization Language",
    category: "Web & Frameworks",
    definition:
      "A human-friendly data serialization format commonly employed in configuration files, Markdown frontmatter blocks, dotfiles, and CI/CD pipelines due to its clear indentation-based hierarchy.",
    aliases: [".yml", "YAML Ain't Markup Language"],
    postIds: ["mango-astro"],
  },

  // Z
  {
    id: "zorin",
    name: "Zorin",
    letter: "Z",
    fullName: "Modern Clean Linux Desktop Theme",
    category: "Linux & WM",
    definition:
      "An elegant desktop visual theme combining refined light and dark neutral grays with saturated blue and paper accents, tuned for maximum ergonomics and distraction-free daily computer usage.",
    aliases: ["Zorin Light", "Zorin OS Theme"],
    postIds: ["bspwm-paper", "sway-latte"],
  },
  {
    id: "zsh",
    name: "Zsh",
    letter: "Z",
    fullName: "Z Shell with Advanced Command Line Ergonomics",
    category: "DevOps & CLI",
    definition:
      "An interactive Unix command interpreter extending Bourne Shell with sophisticated tab-completion engines, glob qualifiers, directory spelling corrections, and plugin framework extensibility.",
    aliases: ["Z Shell", "/bin/zsh"],
    postIds: ["bspwm-cobalt", "mango-astro"],
  },
];
