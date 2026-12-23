// ════════════════════════════════════════════════════════════════════════
// ARCHIVE — Computer Science (benched 2026-12-13)
//
// The Computer Science strand is finished with, so it is NOT in `CATEGORIES`: no route, no landing-page tab, no
// Developing-tools listing, no Project dashboard card. Nothing is deleted — the tools are still in `src/tools/ComputerScience/`
// and `src/tools/Binary/`, the shell in `src/shared/cs/`, and the tests still run on them.
//
// To bring it back: move this category into `CATEGORIES` in `src/registry.ts` (change `../tools/` to `./tools/`), add
// 'Computer Science' back to `SUBJECTS` in `src/components/LandingPage.tsx`, then run `npm run facts`.
// See docs/BACKBENCH.md.
// ════════════════════════════════════════════════════════════════════════

import type { ComponentType } from 'react';

export const ARCHIVED_CATEGORIES: {
  name: string;
  subject: string;
  tools: { id: string; path: string; name: string; description: string; group?: string; enabled?: boolean; load: () => Promise<{ default: ComponentType }> }[];
}[] = [
  {
    name: 'Computer Science',
    subject: 'Computer Science',
    tools: [
      { group: 'Computer systems', id: 'cpu-architecture', path: '/cpu-architecture', name: '1.1.1 - CPU Architecture', description: 'Spec-tagged, exam-realistic, mobile-first revision for OCR J277 1.1.1 CPU architecture', load: () => import('../tools/ComputerScience/CpuArchitecture') },
      { group: 'Computer systems', id: 'cpu-performance', path: '/cpu-performance', name: '1.1.2 - CPU Performance', description: 'Clock speed, cache size and cores — and why the CPU with the biggest single number isn\'t always the fastest', load: () => import('../tools/ComputerScience/CpuPerformance') },
      { group: 'Computer systems', id: 'embedded-systems', path: '/embedded-systems', name: '1.1.3 - Embedded Systems', description: 'The purpose and characteristics of embedded systems, with examples — and how they differ from a general-purpose computer', load: () => import('../tools/ComputerScience/EmbeddedSystems') },
      { group: 'Binary & number bases', id: 'binary-addition', path: '/binary-addition', name: 'Binary Arithmetic', description: 'Add 8-bit binary integers and perform binary shifts, identifying overflow and underflow, following the OCR J277 approach', load: () => import('../tools/Binary/BinaryAddition') },
      { group: 'Binary & number bases', id: 'number-bases', path: '/number-bases', name: 'Number Bases', description: 'Convert between denary, binary and hexadecimal up to 8 bits, with place-value working, following OCR J277 1.2.4', load: () => import('../tools/Binary/NumberBases') },
      { group: 'Binary & number bases', id: 'data-units', path: '/data-units', name: 'Data Units', description: 'Convert between bits, nibbles, bytes, KB, MB, GB, TB and PB along the OCR J277 ×1000 scale (×1024 shown in brackets), from one step to several', load: () => import('../tools/Binary/DataUnits') },
      { group: 'Binary & number bases', id: 'file-sizes', path: '/file-sizes', name: 'File Sizes', description: 'Calculate the storage needed for text, images and sound: one calculation, many files.', load: () => import('../tools/Binary/FileSizes') },
      { group: 'Binary & number bases', id: 'binary-counting', path: '/binary-counting', name: 'Binary Counting', description: 'Count in binary beside denary (and hex) with full place value tables — see that every n-bit pattern is the (n−1)-bit pattern with a 0 or a 1 in front', load: () => import('../tools/Binary/BinaryCounting') },
    ],
  },
];
