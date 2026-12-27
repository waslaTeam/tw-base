import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';

type LocalizedText = string | Record<string, string> | null;

export default class StarterSection extends LitElement {
  @property({ type: Object })
  config?: {
    title?: LocalizedText;
    text?: LocalizedText;
    accent?: string;
  };

  static styles = css`
    :host {
      display: block;
      font-family: inherit;
    }

    section {
      padding-block: 2rem;
      padding-inline: 1rem;
      border-inline-start: 4px solid var(--accent, var(--primary, currentColor));
    }

    h2,
    p {
      margin: 0;
    }

    p {
      margin-block-start: 0.5rem;
      line-height: 1.7;
    }
  `;

  render() {
    const title = this.localize(this.config?.title);
    const text = this.localize(this.config?.text);
    if (!title && !text) return nothing;

    const accent = this.config?.accent;
    return html`
      <section style=${accent ? `--accent: ${accent}` : nothing}>
        ${title ? html`<h2>${title}</h2>` : nothing}
        ${text ? html`<p>${text}</p>` : nothing}
      </section>
    `;
  }

  private localize(value?: LocalizedText): string {
    if (!value) return '';
    if (typeof value === 'string') return value;
    return value[document.documentElement.lang] || value.ar || value.en || '';
  }
}
