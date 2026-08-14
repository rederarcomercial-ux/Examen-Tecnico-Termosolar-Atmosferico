/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SolarExamApp } from './components/SolarExamApp';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 text-slate-800 font-sans flex flex-col">
      <main className="flex-1">
        <SolarExamApp />
      </main>
    </div>
  );
}


