import { redirect } from 'next/navigation'

export const metadata = {
  title: 'Studio paused',
  description: 'Content management is being rebuilt.',
}

export default function StudioPage(): never {
  redirect('/')
}
