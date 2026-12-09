import { Link } from 'react-router-dom'
import { Page } from '../components/Page'
import { useI18n } from '../i18n'

export function NotFound() {
  const { dict } = useI18n()
  return (
    <Page className="not-found">
      <span className="eyebrow">404</span>
      <h1 className="display">{dict.notFound.title}</h1>
      <p>{dict.notFound.body}</p>
      <Link to="/" className="btn btn-solid">
        {dict.notFound.cta}
      </Link>
    </Page>
  )
}
