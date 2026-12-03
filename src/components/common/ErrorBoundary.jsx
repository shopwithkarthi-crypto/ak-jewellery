import { Component } from 'react';
import { translate } from '@/i18n';
import { useLanguageStore } from '@/store/useLanguageStore';

/** Catches render errors in a subtree and shows a recoverable message. */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) console.error('[ErrorBoundary]', error, info);
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) this.setState({ error: null });
  }

  render() {
    if (!this.state.error) return this.props.children;
    const lang = useLanguageStore.getState().lang;
    const t = (key) => translate(lang, key);
    return (
      <div className="container-luxe flex min-h-[60vh] flex-col items-start justify-center py-24" role="alert">
        <h1 className="t-heading text-charcoal">{t('error.title')}</h1>
        <p className="mt-4 max-w-lg text-muted">{t('error.text')}</p>
        <button type="button" className="btn btn-primary mt-8" onClick={() => window.location.reload()}>
          {t('error.reload')}
        </button>
      </div>
    );
  }
}
