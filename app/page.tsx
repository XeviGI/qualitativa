"use client"

import React, { useState } from 'react';
import { Mic, Send, ChevronRight, User, Target, Award, FileText } from 'lucide-react';

// Dades simulades del Currículum de Catalunya (LOMLOE)
const mockCompetencies = [
  { id: 'c1', nom: 'Resolució de problemes matemàtics' },
  { id: 'c2', nom: 'Comunicació oral i escolta activa' },
  { id: 'c3', nom: 'Treball cooperatiu i respecte' },
  { id: 'c4', nom: 'Pensament científic i experimental' },
];

const mockAlumnes = [
  { id: 'ALM-00341', grup: '4tA' },
  { id: 'ALM-00342', grup: '4tA' },
  { id: 'ALM-00343', grup: '4tA' },
];

const nivells = [
  { id: 'inicial', nom: 'Inicial', desc: 'Necessita ajuda', color: 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200' },
  { id: 'desenvolupament', nom: 'En desenvolupament', desc: 'Progressa amb suport', color: 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100' },
  { id: 'assolit', nom: 'Assolit', desc: 'Actua amb autonomia', color: 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100' },
  { id: 'avancat', nom: 'Avançat', desc: 'Transfereix a nous contextos', color: 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100' },
];

export default function BaulaApp() {
  const [pas, setPas] = useState(1);
  const [alumneSel, setAlumneSel] = useState('');
  const [compSel, setCompSel] = useState('');
  const [nivellSel, setNivellSel] = useState('');
  const [comentari, setComentari] = useState('');

  const resetForm = () => {
    setPas(1);
    setAlumneSel('');
    setCompSel('');
    setNivellSel('');
    setComentari('');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans antialiased">
      {/* Header Minimalista */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">B</div>
          <h1 className="text-xl font-semibold text-gray-900">Baula</h1>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">4t Primària - Grup A</span>
        </div>
        <button onClick={resetForm} className="text-sm text-gray-500 hover:text-gray-900 transition">
          Cancel·lar
        </button>
      </header>

      {/* Contingut Principal */}
      <main className="max-w-3xl mx-auto p-6">
        
        {/* Barra de Progrés */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3, 4].map((p) => (
            <div key={p} className={`h-1.5 flex-1 rounded-full transition-all ${p <= pas ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
          ))}
        </div>

        {/* PAS 1: Selecció d'Alumne (Pseudonimitzat) */}
        {pas === 1 && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <User className="text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Selecciona l'aprenent</h2>
            </div>
            <p className="text-gray-500 mb-6">Recorda: El sistema manté l'anonimat durant l'anàlisi.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {mockAlumnes.map((a) => (
                <button
                  key={a.id}
                  onClick={() => { setAlumneSel(a.id); setPas(2); }}
                  className="p-4 text-left border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
                >
                  <p className="font-mono font-bold text-lg text-gray-800 group-hover:text-blue-700">{a.id}</p>
                  <p className="text-sm text-gray-500">Grup {a.grup}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* PAS 2: Selecció de Competència */}
        {pas === 2 && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <Target className="text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Què estàs avaluant?</h2>
            </div>
            <p className="text-gray-500 mb-6">Competències Específiques de l'àrea.</p>
            <div className="space-y-3">
              {mockCompetencies.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { setCompSel(c.nom); setPas(3); }}
                  className="w-full p-4 text-left border border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all flex justify-between items-center group"
                >
                  <span className="font-medium text-gray-700 group-hover:text-blue-700">{c.nom}</span>
                  <ChevronRight className="text-gray-400 group-hover:text-blue-500" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* PAS 3: Escala de Progrés */}
        {pas === 3 && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <Award className="text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Nivell d'assoliment</h2>
            </div>
            <p className="text-gray-500 mb-6">En quin punt del procés es troba <span className="font-mono font-bold text-gray-800">{alumneSel}</span>?</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nivells.map((n) => (
                <button
                  key={n.id}
                  onClick={() => { setNivellSel(n.nom); setPas(4); }}
                  className={`p-5 border-2 rounded-xl transition-all text-left ${n.color}`}
                >
                  <p className="font-bold text-lg">{n.nom}</p>
                  <p className="text-sm opacity-80 mt-1">{n.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* PAS 4: Evidència i Feedback Narratiu */}
        {pas === 4 && (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="text-blue-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Afegeix evidència</h2>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-100">
              <p className="text-sm text-gray-500">Resum de l'observació:</p>
              <p className="font-medium text-gray-800">{alumneSel} • {compSel}</p>
              <p className="text-blue-700 font-semibold mt-1">Nivell: {nivellSel}</p>
            </div>

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Feedback narratiu o observació docent
            </label>
            <div className="relative">
              <textarea
                value={comentari}
                onChange={(e) => setComentari(e.target.value)}
                placeholder="Ex: Identifica correctament les propietats però necessita suport per justificar..."
                className="w-full p-4 pr-14 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none h-32"
              />
              <button className="absolute bottom-4 right-4 p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition" title="Dictar per veu">
                <Mic size={20} />
              </button>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setPas(3)} className="px-6 py-3 text-gray-600 hover:text-gray-900 font-medium transition">
                Enrere
              </button>
              <button 
                onClick={() => alert('Observació guardada. La IA analitzarà el patró.')}
                className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
              >
                Guardar Observació <Send size={18} />
              </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
