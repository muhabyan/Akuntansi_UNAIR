export function HomeWordmark({ decorative = false }: { decorative?: boolean }) {
  return <span className="ah-wordmark" aria-hidden={decorative || undefined}
    role={decorative ? undefined : 'img'} aria-label={decorative ? undefined : 'AkuntansiHub'} />;
}

export function StudioWordmark() {
  return <span className="ah-studio-mark" role="img" aria-label="Pendaruna Works" />;
}
