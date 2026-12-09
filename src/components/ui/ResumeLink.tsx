import { ArrowDown } from '@/components/ui/ArrowDown'
import { site } from '@/data/site'

/** Downloads the PDF in public/resume/. */
export function ResumeLink() {
  return (
    <a className="resume-link" href={site.resume.href} download={site.resume.file}>
      <span>Download resume</span>
      <ArrowDown />
    </a>
  )
}
