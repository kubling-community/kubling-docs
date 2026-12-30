import signatures from './kdv-26.6-certificate-signatures.json'

export default function CertificateSignatureList() {
  return (
    <pre
      aria-label="Certificate signatures accepted by KDV 26.6"
      tabIndex={0}
      className="max-h-96 overflow-auto rounded-md bg-slate-50 p-4 text-sm leading-6 dark:bg-neutral-950"
    >
      {signatures.join('\n')}
    </pre>
  )
}
