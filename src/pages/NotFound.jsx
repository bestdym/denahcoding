import Button from '../components/Button.jsx'
import { LogoMark } from '../components/Logo.jsx'

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80vh] flex-col items-center justify-center pt-24 text-center">
      <LogoMark className="h-20 w-20" />
      <p className="mt-8 text-sm font-semibold tracking-widest text-sage-500 uppercase">404</p>
      <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">This room isn’t on the blueprint.</h1>
      <p className="mt-4 max-w-md text-slate-brand-500">The page you’re looking for doesn’t exist or has moved.</p>
      <Button to="/" arrow className="mt-8">
        Back to home
      </Button>
    </section>
  )
}
