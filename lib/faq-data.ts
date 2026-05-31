export type FaqItem = {
  question: string
  answer: string
}

export const faqs: FaqItem[] = [
  {
    question: "Does Sofile store my files?",
    answer:
      "No. Sofile connects directly to your existing cloud storage via official APIs. Your files stay where they are — we just make them searchable and visible inside Adobe apps. We never copy, cache, or store your media on our servers.",
  },
  {
    question: "How does Sofile work with Premiere Pro?",
    answer:
      "Sofile runs as a panel inside Premiere Pro and Audition. You can search your cloud buckets, preview thumbnails and waveforms, and drag assets directly onto your timeline. Assets are streamed or downloaded on-demand as you edit.",
  },
  {
    question: "Which cloud providers are supported?",
    answer:
      "We support AWS S3, Backblaze B2, Wasabi, Google Cloud Storage, Dropbox, and OneDrive. The Free plan connects 1 provider; Pro and Business support unlimited connections.",
  },
  {
    question: 'What is the "Share Project" feature?',
    answer:
      'Share Project lets you export a Premiere or Audition project file with all cloud asset references intact. When a collaborator opens it with Sofile, assets sync automatically from the cloud — no more "Media Offline" errors or manual relinking.',
  },
  {
    question: "Is my data secure?",
    answer:
      "Your cloud credentials are stored locally on your machine with encryption. We use official APIs with read-only mode available for extra safety. Sofile never has direct access to your files — we only generate indexes and thumbnails on your local machine.",
  },
]
