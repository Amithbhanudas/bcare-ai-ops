"use client";

import { useEffect, useState } from "react";

const statuses = [
  "Sample Collected",
  "In Transit",
  "Received at Lab",
  "Processing",
  "Report Ready",
];

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [doctorNotes, setDoctorNotes] = useState("");
  const [draftReport, setDraftReport] = useState("");
  
  useEffect(() => {
  async function loadSample() {
    const response = await fetch("/api/samples");
    const data = await response.json();

    const savedStep = statuses.indexOf(data.status);
    if (savedStep >= 0) {
      setCurrentStep(savedStep);
    }
  }

  loadSample();
}, []);

  async function moveNext() {
  if (currentStep < statuses.length - 1) {
    const nextStep = currentStep + 1;
    const nextStatus = statuses[nextStep];

    setCurrentStep(nextStep);

    await fetch("/api/samples", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: nextStatus }),
    });
  }
}

  function generateDraftReport() {
    setDraftReport(
      `Draft Report Summary:\n\nPatient sample BCARE-1001 has reached "${statuses[currentStep]}". Based on the doctor's notes, this draft can be reviewed and edited before final approval.\n\nDoctor Notes:\n${doctorNotes || "No doctor notes entered yet."}\n\nRecommendation: Human review is required before this report is finalized.`
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <section className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="mb-4 inline-block rounded-full border border-red-400/40 px-4 py-2 text-sm text-red-200">
            BCare AI Ops Platform
          </p>

          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            AI-powered healthcare operations for clinics and diagnostic centers.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            BCare helps healthcare teams track lab samples, reduce manual follow-ups,
            support doctor report drafting, and give patients clearer status visibility.
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Sample Tracking Demo</h2>
              <p className="mt-2 text-slate-400">
                Patient: Ravi Kumar | Sample ID: BCARE-1001
              </p>
            </div>

            <button
              onClick={moveNext}
              className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600 disabled:bg-slate-700"
              disabled={currentStep === statuses.length - 1}
            >
              Move to Next Status
            </button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {statuses.map((status, index) => (
              <div
                key={status}
                className={`rounded-2xl border p-4 text-center ${
                  index <= currentStep
                    ? "border-red-400 bg-red-500/10 text-red-100"
                    : "border-slate-700 bg-slate-950 text-slate-500"
                }`}
              >
                <p className="text-sm font-semibold">{status}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-slate-950 p-6">
            <p className="text-sm text-slate-400">Current Status</p>
            <p className="mt-2 text-3xl font-bold text-red-200">
              {statuses[currentStep]}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-2xl font-semibold">Doctor Copilot Demo</h2>
          <p className="mt-2 text-slate-400">
            Enter doctor notes and generate a structured draft report for review.
          </p>

          <textarea
            value={doctorNotes}
            onChange={(event) => setDoctorNotes(event.target.value)}
            placeholder="Example: Patient reports fatigue and mild fever. CBC sample collected for lab review."
            className="mt-6 min-h-32 w-full rounded-2xl border border-slate-700 bg-slate-950 p-4 text-white outline-none focus:border-red-400"
          />

          <button
            onClick={generateDraftReport}
            className="mt-4 rounded-xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600"
          >
            Generate Draft Report
          </button>

          {draftReport && (
            <pre className="mt-6 whitespace-pre-wrap rounded-2xl bg-slate-950 p-6 text-sm text-slate-200">
              {draftReport}
            </pre>
          )}
        </div>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-2xl font-semibold">Patient Status View</h2>
          <p className="mt-2 text-slate-400">
            A simple patient-facing view that reduces manual calls and follow-ups.
          </p>

          <div className="mt-6 rounded-2xl bg-slate-950 p-6">
            <p className="text-sm text-slate-400">Sample ID</p>
            <p className="mt-1 text-xl font-semibold">BCARE-1001</p>

            <p className="mt-6 text-sm text-slate-400">Patient Message</p>
            <p className="mt-2 text-2xl font-bold text-red-200">
              Your sample status is: {statuses[currentStep]}
            </p>

            <p className="mt-4 text-slate-300">
              {currentStep === statuses.length - 1
                ? "Your report is ready. Please contact the clinic for next steps."
                : "Your sample is being processed. Please check back later for updates."}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}