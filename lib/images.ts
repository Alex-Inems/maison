/** Local fashion images — each file used only once across the site */

export function img(src: string, _width = 1200, _height?: number) {
    return src;
}

export const PHOTOS = {
    heroSlide1: "/images/fashion-07.jpg", // Morning in Marais
    heroSlide2: "/images/fashion-02.jpg",

    featuredCrimson: "/images/fashion-03.jpg",
    featuredNoir: "/images/fashion-04.jpg",
    featuredGolden: "/images/fashion-05.jpg",

    journalArchitecture: "/images/fashion-06.jpg",
    journalMarais: "/images/fashion-07.jpg",
    journalCraft: "/images/fashion-08.jpg",

    trendingVelvet: "/images/fashion-09.jpg",
    trendingSilk: "/images/fashion-10.jpg",
    trendingLinen: "/images/fashion-11.jpg",
    trendingCashmere: "/images/fashion-12.jpg",

    categoryWomen: "/images/fashion-13.jpg",
    categoryMen: "/images/fashion-14.jpg",
    categoryAccessories: "/images/fashion-15.jpg",

    brandHeritage: "/images/fashion-16.jpg",

    lookbookMain: "/images/fashion-17.jpg",
    lookbookTwo: "/images/fashion-18.jpg",
    lookbookThree: "/images/fashion-19.jpg",
    lookbookFour: "/images/fashion-20.jpg",

    campaignWhite: "/images/fashion-21.jpg",

    eventParis: "/images/fashion-22.jpg",
    eventGala: "/images/fashion-23.jpg",
    eventTokyo: "/images/fashion-24.jpg",

    videoNoir: "/images/fashion-25.jpg",

    testimonialPortrait: "/images/fashion-26.jpg",

    valueCraft: "/images/fashion-27.jpg",
    valueSustain: "/images/fashion-28.jpg",
    valueExclusive: "/images/fashion-29.jpg",

    insta1: "/images/fashion-30.jpg",
    insta2: "/images/fashion-31.jpg",
    insta3: "/images/fashion-32.jpg",
    insta4: "/images/fashion-33.jpg",
    insta5: "/images/fashion-34.jpg",

    editorialPageHero: "/images/fashion-35.jpg",
    editorialPageFeature: "/images/fashion-36.jpg",
    editorialPageStory1: "/images/fashion-37.jpg",
    editorialPageStory2: "/images/fashion-38.jpg",
    editorialPageStory3: "/images/fashion-39.jpg",
    editorialPageAtelier: "/images/fashion-40.jpg",

    collectionHaute: "/images/fashion-41.jpg",
    collectionRtw: "/images/fashion-42.jpg",
    collectionAcc: "/images/fashion-43.jpg",

    newSeasonHero: "/images/fashion-44.jpg",
    newSeasonProduct1: "/images/fashion-45.jpg",
    newSeasonProduct2: "/images/fashion-46.jpg",
    newSeasonProduct3: "/images/fashion-47.jpg",
    newSeasonProduct4: "/images/fashion-48.jpg",
    newSeasonProduct5: "/images/fashion-49.jpg",
    newSeasonProduct6: "/images/fashion-50.jpg",
    newSeasonEditorial: "/images/fashion-51.jpg",
    newSeasonBanner: "/images/fashion-52.jpg",

    archive2025: "/images/fashion-53.jpg",
    archive2024: "/images/fashion-54.jpg",
    archive2023: "/images/fashion-55.jpg",
} as const;

export const INSTAGRAM_PHOTOS = [
    PHOTOS.insta1,
    PHOTOS.insta2,
    PHOTOS.insta3,
    PHOTOS.insta4,
    PHOTOS.insta5,
] as const;
