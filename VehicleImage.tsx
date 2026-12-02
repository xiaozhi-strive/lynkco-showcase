import type { Model } from './content';
import heroSmall from './responsive/07gt-800.webp';
import heroWide from './responsive/07gt-1440.webp';

const thumbnails = import.meta.glob<string>('./responsive/*-thumb.webp', {
  eager: true, import: 'default', query: '?url',
});

type Props = { model: Model; hero?: boolean; className?: string; alt: string };

export default function VehicleImage({ model, hero = false, className, alt }: Props) {
  const slug = model.official.split('/').pop();
  const small = thumbnails['./responsive/' + slug + '-thumb.webp'];
  const firstHero = hero && model.id === '07gt';
  return <picture>
    {firstHero && <source media="(max-width: 800px)" srcSet={heroSmall} />}
    {!hero && <source media="(max-width: 800px)" srcSet={small} />}
    <img className={className} src={firstHero ? heroWide : model.image} alt={alt}
      loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined}
      decoding="async" width="900" height="506" />
  </picture>;
}
