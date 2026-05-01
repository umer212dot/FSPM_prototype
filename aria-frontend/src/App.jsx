import { useEffect, useMemo, useState } from 'react'

const functionalRequirements = [
  {
    title: 'User Registration and Authentication',
    detail:
      'Secure user sign-up and login with password encryption, session management, and role-based access support.',
  },
  {
    title: 'Vehicle Browsing and Search',
    detail:
      'Users can browse and filter vehicles by type, price, brand, and availability with scalable pagination.',
  },
  {
    title: 'Booking and Rental Management',
    detail:
      'Customers can book vehicles, review booking history, and receive confirmations with dynamic pricing support.',
  },
  {
    title: 'Payment Integration',
    detail:
      'Secure payment handling through modular gateway integration with refund and discount support.',
  },
  {
    title: 'Admin Dashboard and Fleet Management',
    detail:
      'Admins can manage vehicles, monitor rental statistics, and track maintenance schedules and history.',
  },
  {
    title: 'Ratings and Reviews',
    detail:
      'Verified users can rate vehicles and leave post-rental feedback with moderation-ready indexing.',
  },
  {
    title: 'Notifications and Alerts',
    detail:
      'The platform sends booking confirmations, reminders, and customizable user notification alerts.',
  },
]

const nonFunctionalRequirements = [
  {
    title: 'Performance and Availability',
    detail:
      'Response times under 2 seconds with support for up to 1,000 concurrent users and 99.9% availability.',
  },
  {
    title: 'Safety and Reliability',
    detail:
      'Input validation, backup planning, error logging, and rollback safeguards prevent transactional inconsistency.',
  },
  {
    title: 'Security and Access Control',
    detail:
      'Role-based authorization, encrypted credentials, HTTPS-secured sensitive operations, and audit trails.',
  },
  {
    title: 'User Documentation Readiness',
    detail:
      'Planned manuals, admin guide, contextual help, and onboarding tutorial content for smooth adoption.',
  },
]

const processingSteps = [
  'Analyzing transcript...',
  'Extracting requirements...',
  'Generating SRS...',
  'Finalizing prototype...',
]

function App() {
  const [view, setView] = useState('landing')
  const [uploadedFile, setUploadedFile] = useState(null)
  const [stepIndex, setStepIndex] = useState(0)
  const [uploadError, setUploadError] = useState('')
  const [isDragging, setIsDragging] = useState(false)

  const progressValue = useMemo(() => ((stepIndex + 1) / processingSteps.length) * 100, [stepIndex])

  useEffect(() => {
    if (view !== 'processing') return

    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= processingSteps.length - 1) {
          window.clearInterval(timer)
          window.setTimeout(() => setView('results'), 900)
          return prev
        }
        return prev + 1
      })
    }, 1400)

    return () => window.clearInterval(timer)
  }, [view])

  const startProcessing = () => {
    if (!uploadedFile) {
      setUploadError('Please upload a transcript (.txt) before processing.')
      return
    }
    setUploadError('')
    setStepIndex(0)
    setView('processing')
  }

  const setSelectedFile = (file) => {
    if (!file) return
    if (file.type !== 'text/plain' && !file.name.toLowerCase().endsWith('.txt')) {
      setUploadedFile(null)
      setUploadError('Only .txt transcript files are supported.')
      return
    }
    setUploadedFile(file)
    setUploadError('')
  }

  const onUpload = (event) => {
    const file = event.target.files?.[0]
    setSelectedFile(file)
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (event) => {
    event.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    const file = event.dataTransfer?.files?.[0]
    setSelectedFile(file)
  }

  const openUploadPage = () => setView('upload')

  const downloadSRS = () => {
    const link = document.createElement('a')
    link.href = '/SRS - Vehicle Rental System.docx'
    link.download = 'SRS - Vehicle Rental System.docx'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const renderLanding = () => (
    <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-6 py-16">
      <div className="glass-card rounded-3xl p-8 md:p-12">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-700">
          ARIA: Automated Requirements and Interview Agent
        </div>
        <h1 className="mb-4 pb-4 bg-linear-to-r from-indigo-600 via-purple-600 to-cyan-600 bg-clip-text text-4xl font-bold text-transparent md:text-6xl">
          AI-Powered Requirements Engineering
        </h1>
        <p className="mx-auto mb-8 max-w-3xl text-lg  text-indigo-700 px-4 py-1">
        ARIA is an AI-powered web application that automates software requirements elicitation through
        intelligent stakeholder interviews. The system replaces manual requirement gathering by
         conducting structured AI-driven interviews, extracting requirements, and 
         generating formal documentation and prototypes.
        </p>
        <div className="grid gap-4 text-left text-slate-600 md:grid-cols-4">
          <div className="rounded-xl bg-white/70 p-4 shadow-sm">1. Upload transcript</div>
          <div className="rounded-xl bg-white/70 p-4 shadow-sm">2. AI analysis</div>
          <div className="rounded-xl bg-white/70 p-4 shadow-sm">3. Requirements extraction</div>
          <div className="rounded-xl bg-white/70 p-4 shadow-sm">4. SRS download</div>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={openUploadPage}
            className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-500"
          >
            Start Interview
          </button>
          <button
            type="button"
            onClick={openUploadPage}
            className="rounded-xl border border-indigo-200 bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Upload Transcript
          </button>
        </div>
      </div>
    </section>
  )

  const renderUpload = () => (
    <section className="mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-6 py-16">
      <div className="glass-card w-full rounded-3xl p-8 md:p-10">
        <h2 className="mb-2 text-3xl font-bold text-slate-900">Upload Interview Transcript</h2>
        <p className="mb-8 text-slate-600">
          Drag and drop or choose a .txt file to simulate ARIA transcript processing.
        </p>
        <label
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 transition ${
            isDragging
              ? 'border-indigo-500 bg-indigo-100/80'
              : 'border-indigo-300 bg-indigo-50/50 hover:bg-indigo-100/60'
          }`}
        >
          <span className="mb-2 text-lg font-semibold text-indigo-700">Drop transcript here</span>
          <span className="mb-5 text-sm text-slate-500">or click to browse</span>
          <span className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
            Choose .txt File
          </span>
          <input type="file" accept=".txt" onChange={onUpload} className="hidden" />
        </label>
        {uploadedFile ? (
          <p className="mt-5 rounded-lg bg-emerald-50 px-4 py-3 text-emerald-700">
            Uploaded: <span className="font-semibold">{uploadedFile.name}</span>
          </p>
        ) : (
          <p className="mt-5 text-sm text-slate-500">No transcript uploaded yet.</p>
        )}
        {uploadError ? <p className="mt-3 rounded-lg bg-rose-50 px-4 py-3 text-rose-700">{uploadError}</p> : null}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={startProcessing}
            className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-500"
          >
            Process Transcript
          </button>
          <button
            type="button"
            onClick={() => setView('landing')}
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Back
          </button>
        </div>
      </div>
    </section>
  )

  const renderProcessing = () => (
    <section className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
      <div className="glass-card w-full rounded-3xl p-8 md:p-12">
        <div className="mx-auto mb-6 h-14 w-14 rounded-full bg-indigo-100 p-2 step-pulse">
          <div className="h-full w-full animate-spin rounded-full border-4 border-indigo-300 border-t-indigo-700" />
        </div>
        <h2 className="mb-2 text-3xl font-bold text-slate-900">Simulated AI Processing</h2>
        <p className="mb-8 text-slate-600">ARIA is preparing your requirements package...</p>

        <div className="mb-5 h-3 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full bg-linear-to-r from-indigo-500 to-cyan-500 transition-all duration-700" style={{ width: `${progressValue}%` }} />
        </div>

        <div className="space-y-3 text-left">
          {processingSteps.map((step, index) => {
            const isActive = index === stepIndex
            const isDone = index < stepIndex
            return (
              <div
                key={step}
                className={`rounded-xl px-4 py-3 transition ${
                  isDone ? 'bg-emerald-50 text-emerald-700' : isActive ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-50 text-slate-500'
                }`}
              >
                {isDone ? '✓ ' : isActive ? '• ' : '○ '}
                {step}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )

  const renderResults = () => (
    <section className="mx-auto min-h-screen w-full max-w-6xl px-6 py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Generated Requirements</h2>
          <p className="text-slate-600">Simulated extraction completed from uploaded transcript.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={downloadSRS}
            className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-500"
          >
            Download SRS
          </button>
          <button
            type="button"
            className="rounded-xl border border-indigo-200 bg-white px-5 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            View Generated Prototype
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="glass-card rounded-2xl p-6">
          <h3 className="mb-4 text-xl font-bold text-slate-900">Functional Requirements</h3>
          <div className="space-y-3">
            {functionalRequirements.map((item) => (
              <article key={item.title} className="rounded-xl border border-indigo-100 bg-white/80 p-4">
                <h4 className="font-semibold text-indigo-700">{item.title}</h4>
                <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <h3 className="mb-4 text-xl font-bold text-slate-900">Non-Functional Requirements</h3>
          <div className="space-y-3">
            {nonFunctionalRequirements.map((item) => (
              <article key={item.title} className="rounded-xl border border-cyan-100 bg-white/80 p-4">
                <h4 className="font-semibold text-cyan-700">{item.title}</h4>
                <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={() => {
            setUploadedFile(null)
            setUploadError('')
            setIsDragging(false)
            setView('landing')
          }}
          className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Start New Simulation
        </button>
      </div>
    </section>
  )

  return (
    <main>{view === 'landing' ? renderLanding() : view === 'upload' ? renderUpload() : view === 'processing' ? renderProcessing() : renderResults()}</main>
  )
}

export default App
