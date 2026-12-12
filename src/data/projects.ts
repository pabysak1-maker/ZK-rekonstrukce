/**
 * Ukázky služeb — fotky ze složky `fotky/`, převedené do `public/fotky/*.webp`
 * skriptem `scripts/convert_photos.py` (delší strana max 1920 px, bez zvětšování).
 *
 * Konvence názvů: <služba>-1 je hlavní (náhled na kartě), další (<služba>-2, -3)
 * jdou do lightboxu. Soubory s "okna" v názvu se nepoužívají.
 *
 * `caption` popisuje, co je na fotce skutečně vidět — nevymýšlet nic navíc.
 */

export interface ProjectImage {
  id: string
  url: string
  /** popis pro čtečky a lightbox — co je na fotce vidět */
  caption: string
}

export interface Project {
  id: string
  /** název služby, bez města a roku */
  title: string
  type: string
  /** jednou větou, co je na fotkách vidět */
  description: string
  cover: ProjectImage
  images: ProjectImage[]
}

const img = (id: string, caption: string): ProjectImage => ({
  id,
  url: `/fotky/${id}.webp`,
  caption,
})

export const projects: Project[] = [
  {
    id: 'rekonstrukce-bytu',
    title: 'Rekonstrukce bytu',
    type: 'Rekonstrukce',
    description: 'Bourací práce, nové příčky a hrubá stavba při rekonstrukci bytu.',
    cover: img('byt-1', 'Bourací práce v bytě'),
    images: [
      img('byt-1', 'Bourací práce v bytě — bourání příček a zajištěné stropy'),
      img('byt-2', 'Zděná příčka a hrubá stavba u okna'),
      img('byt-3', 'Zakryté podlahy a dveře během prací'),
    ],
  },
  {
    id: 'rekonstrukce-kuchyne',
    title: 'Rekonstrukce kuchyně',
    type: 'Rekonstrukce',
    description: 'Rekonstrukce kuchyně v průběhu prací — kuchyně, ostrůvek a obklady.',
    cover: img('kuchyn-1', 'Rekonstrukce kuchyně v průběhu prací'),
    images: [
      img('kuchyn-1', 'Rekonstrukce kuchyně v průběhu prací — ostrůvek a linka'),
      img('kuchyn-2', 'Obklady a elektroinstalace před dokončením'),
    ],
  },
  {
    id: 'rekonstrukce-koupelny',
    title: 'Rekonstrukce koupelny',
    type: 'Rekonstrukce',
    description: 'Dokončená koupelna s bílými obklady, vanou a sprchovým sklem.',
    cover: img('koupelna-1', 'Dokončená koupelna s obklady'),
    images: [img('koupelna-1', 'Dokončená koupelna s obklady, vanou a sprchovým sklem')],
  },
  {
    id: 'terasy',
    title: 'Terasy a venkovní plochy',
    type: 'Terasy',
    description: 'Venkovní práce — řezání dlažebních prvků na místě.',
    cover: img('terasa-1', 'Řezání dlažebních prvků na místě'),
    images: [img('terasa-1', 'Řezání dlažebních prvků na místě')],
  },
  {
    id: 'schody',
    title: 'Výstavba schodů',
    type: 'Schody',
    description: 'Hrubá stavba schodiště — betonové stupně, zdivo a zábradlí.',
    cover: img('schody-1', 'Hrubá stavba schodiště'),
    images: [img('schody-1', 'Hrubá stavba schodiště — betonové stupně a zábradlí')],
  },
  {
    id: 'podlahy',
    title: 'Podlahy',
    type: 'Podlahy',
    description: 'Pokládka podkladní membrány před pokládkou podlahy.',
    cover: img('podlaha-1', 'Pokládka podkladní membrány'),
    images: [img('podlaha-1', 'Pokládka podkladní membrány před pokládkou podlahy')],
  },
]
