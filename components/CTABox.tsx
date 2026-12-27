import { SmartLink } from '@/components/SmartLink';

export function CTABox({
  title,
  body,
  buttonLabel,
  buttonHref,
}: {
  title: string;
  body: string;
  buttonLabel: string;
  buttonHref: string;
}) {
  return (
    <section className="cta" aria-label="Call to action">
      <strong>{title}</strong>
      <p className="muted" style={{ margin: '6px 0 12px' }}>{body}</p>
      <SmartLink className="btn-primary" href={buttonHref} target="_blank">{buttonLabel}</SmartLink>
    </section>
  );
}
