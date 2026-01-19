import type { Schema, Struct } from '@strapi/strapi';

export interface AboutPageFeatures extends Struct.ComponentSchema {
  collectionName: 'components_about_page_features';
  info: {
    displayName: 'features';
  };
  attributes: {
    description: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface AboutPageHeadsCard extends Struct.ComponentSchema {
  collectionName: 'components_about_page_heads_cards';
  info: {
    displayName: 'HeadsCard';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    linkedin: Schema.Attribute.String;
    name: Schema.Attribute.String;
    role: Schema.Attribute.String;
  };
}

export interface AboutPageIntro extends Struct.ComponentSchema {
  collectionName: 'components_about_page_intros';
  info: {
    displayName: 'Intro';
  };
  attributes: {
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'about-page.features', true>;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface AboutPageLeadership extends Struct.ComponentSchema {
  collectionName: 'components_about_page_leaderships';
  info: {
    displayName: 'Leadership';
  };
  attributes: {
    description: Schema.Attribute.Text;
    Heads: Schema.Attribute.Component<'about-page.heads-card', true>;
    title: Schema.Attribute.String;
  };
}

export interface CareerFeatures extends Struct.ComponentSchema {
  collectionName: 'components_career_features';
  info: {
    displayName: 'features';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface CareerJobs extends Struct.ComponentSchema {
  collectionName: 'components_career_jobs';
  info: {
    displayName: 'jobs';
  };
  attributes: {
    description: Schema.Attribute.Text;
    experience: Schema.Attribute.String;
    location: Schema.Attribute.String;
    position: Schema.Attribute.String;
    qualifications: Schema.Attribute.Component<'career.qualifications', true>;
    skills: Schema.Attribute.Component<'career.qualifications', true>;
    type: Schema.Attribute.Enumeration<
      ['Full Time', 'Part Time', 'Internship']
    >;
  };
}

export interface CareerOpenings extends Struct.ComponentSchema {
  collectionName: 'components_career_openings';
  info: {
    displayName: 'Openings';
  };
  attributes: {
    description: Schema.Attribute.Text;
    jobs: Schema.Attribute.Component<'career.jobs', true>;
    title: Schema.Attribute.String;
  };
}

export interface CareerQualifications extends Struct.ComponentSchema {
  collectionName: 'components_career_qualifications';
  info: {
    displayName: 'bulletPoints';
  };
  attributes: {
    point: Schema.Attribute.String;
  };
}

export interface CareerWhyUs extends Struct.ComponentSchema {
  collectionName: 'components_career_why_uses';
  info: {
    displayName: 'why-us';
  };
  attributes: {
    features: Schema.Attribute.Component<'career.features', true>;
    title: Schema.Attribute.String;
  };
}

export interface ContactContactForm extends Struct.ComponentSchema {
  collectionName: 'components_contact_contact_forms';
  info: {
    displayName: 'ContactForm';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.String;
    email: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    jobTitle: Schema.Attribute.String;
    message: Schema.Attribute.String;
    name: Schema.Attribute.String;
    organisation: Schema.Attribute.String;
    phone: Schema.Attribute.String;
  };
}

export interface ContactInfo extends Struct.ComponentSchema {
  collectionName: 'components_contact_infos';
  info: {
    displayName: 'Info';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
  };
}

export interface DiagonalCapabilities extends Struct.ComponentSchema {
  collectionName: 'components_diagonal_capabilities';
  info: {
    displayName: 'string-item';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface ElementsCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_cards';
  info: {
    displayName: 'card';
  };
  attributes: {
    bgImage: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ElementsCatSection extends Struct.ComponentSchema {
  collectionName: 'components_elements_cat_sections';
  info: {
    displayName: 'cta-section';
  };
  attributes: {
    bgImage: Schema.Attribute.Media<'images'>;
    buttonText: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    href: Schema.Attribute.String;
    maxWidth: Schema.Attribute.String;
    slug: Schema.Attribute.String;
  };
}

export interface ElementsDataCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_data_cards';
  info: {
    displayName: 'data-card';
  };
  attributes: {
    bgColors: Schema.Attribute.String;
    description: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    number: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ElementsEndPart extends Struct.ComponentSchema {
  collectionName: 'components_elements_end_parts';
  info: {
    displayName: 'end-part';
  };
  attributes: {
    bgImage: Schema.Attribute.Media<'images'>;
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    highlight: Schema.Attribute.String;
    showButton: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
  };
}

export interface ElementsLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_links';
  info: {
    displayName: 'link';
  };
  attributes: {
    href: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

export interface ElementsLogo extends Struct.ComponentSchema {
  collectionName: 'components_elements_logos';
  info: {
    displayName: 'logo';
  };
  attributes: {
    logoImage: Schema.Attribute.Media<'images' | 'files'>;
    logoLink: Schema.Attribute.String;
    logoText: Schema.Attribute.String;
  };
}

export interface ElementsMissionCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_mission_cards';
  info: {
    displayName: 'mission-card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    staggerClass: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ElementsPhilosophyCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_philosophy_cards';
  info: {
    displayName: 'philosophy-card';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String;
    color: Schema.Attribute.String;
    description: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
    title: Schema.Attribute.String;
  };
}

export interface ElementsRetroGrid extends Struct.ComponentSchema {
  collectionName: 'components_elements_retro_grids';
  info: {
    displayName: 'retro-grid';
  };
  attributes: {
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
  };
}

export interface ElementsWhoWeAreCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_who_we_are_cards';
  info: {
    displayName: 'who-we-are-card';
  };
  attributes: {
    icon: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
    text: Schema.Attribute.String;
  };
}

export interface FooterBottomLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_bottom_links';
  info: {
    displayName: 'bottom-link';
  };
  attributes: {
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

export interface FooterFooterDropdownItem extends Struct.ComponentSchema {
  collectionName: 'components_footer_footer_dropdown_items';
  info: {
    displayName: 'footer-dropdownItem';
  };
  attributes: {
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

export interface FooterFooterNavItem extends Struct.ComponentSchema {
  collectionName: 'components_footer_footer_nav_items';
  info: {
    displayName: 'footer-navItem';
  };
  attributes: {
    dropdown: Schema.Attribute.Component<'footer.footer-dropdown-item', true>;
    name: Schema.Attribute.String;
  };
}

export interface FooterSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_social_links';
  info: {
    displayName: 'social-link';
  };
  attributes: {
    icon: Schema.Attribute.String;
    platform: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface GlobalFooter extends Struct.ComponentSchema {
  collectionName: 'components_global_footers';
  info: {
    displayName: 'Footer';
  };
  attributes: {
    bottomLinks: Schema.Attribute.Component<'footer.bottom-link', true>;
    copyrightText: Schema.Attribute.String;
    footerDescription: Schema.Attribute.Text;
    footerHeading: Schema.Attribute.String;
    footerNavItems: Schema.Attribute.Component<'footer.footer-nav-item', true>;
    logo: Schema.Attribute.Component<'elements.logo', false>;
    socialLinks: Schema.Attribute.Component<'footer.social-link', true>;
  };
}

export interface GlobalNavbar extends Struct.ComponentSchema {
  collectionName: 'components_global_navbars';
  info: {
    displayName: 'Navbar';
  };
  attributes: {
    contactLink: Schema.Attribute.Component<'elements.link', false>;
    logo: Schema.Attribute.Component<'elements.logo', false>;
    NavItems: Schema.Attribute.Component<'navbar.menu', true>;
  };
}

export interface HomepageDataSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_data_sections';
  info: {
    displayName: 'data-section';
  };
  attributes: {
    highlight: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    valueCards: Schema.Attribute.Component<'elements.data-card', true>;
  };
}

export interface HomepageHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_hero_sections';
  info: {
    displayName: 'hero-section';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    heroDescription: Schema.Attribute.Blocks;
    heroTitle: Schema.Attribute.String;
    heroVideo: Schema.Attribute.Media<'images'>;
    highlighBrandName: Schema.Attribute.String;
    highlightedText: Schema.Attribute.String;
  };
}

export interface HomepageMissionSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_mission_sections';
  info: {
    displayName: 'mission-section';
  };
  attributes: {
    description: Schema.Attribute.Text;
    missionCards: Schema.Attribute.Component<'elements.mission-card', true>;
    title: Schema.Attribute.String;
  };
}

export interface HomepagePhilosophy extends Struct.ComponentSchema {
  collectionName: 'components_homepage_philosophy_s';
  info: {
    displayName: 'philosophy ';
  };
  attributes: {
    description: Schema.Attribute.String;
    items: Schema.Attribute.Component<'elements.philosophy-card', true>;
    title: Schema.Attribute.String;
  };
}

export interface HomepageRetroGridSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_retro_grid_sections';
  info: {
    displayName: 'retro-grid-section';
  };
  attributes: {
    h1: Schema.Attribute.String;
    h2: Schema.Attribute.String;
    h3: Schema.Attribute.String;
    retroLinks: Schema.Attribute.Component<'elements.retro-grid', true>;
  };
}

export interface HomepageWhoWeAreSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_who_we_are_sections';
  info: {
    displayName: 'who-we-are-section';
  };
  attributes: {
    cardItems: Schema.Attribute.Component<'elements.who-we-are-card', true>;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    triangleImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    triangleVideo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
  };
}

export interface HomepageWhyJoin extends Struct.ComponentSchema {
  collectionName: 'components_homepage_why_joins';
  info: {
    displayName: 'why-join';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    whyJoinCard: Schema.Attribute.Component<'elements.card', true>;
  };
}

export interface HorizontalExploreDiagonals extends Struct.ComponentSchema {
  collectionName: 'components_horizontal_explore_diagonals';
  info: {
    displayName: 'explore-diagonals';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    slug: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HorizontalKeyPoints extends Struct.ComponentSchema {
  collectionName: 'components_horizontal_key_points';
  info: {
    displayName: 'key-points';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface IndustryUseCaseCard extends Struct.ComponentSchema {
  collectionName: 'components_industry_use_case_cards';
  info: {
    displayName: 'industry-card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface IndustryValuePoolCard extends Struct.ComponentSchema {
  collectionName: 'components_industry_value_pool_cards';
  info: {
    displayName: 'value-pool-card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface NavbarDropdownItem extends Struct.ComponentSchema {
  collectionName: 'components_navbar_dropdown_items';
  info: {
    displayName: 'dropdown-item';
  };
  attributes: {
    color: Schema.Attribute.String;
    description: Schema.Attribute.Blocks;
    icon: Schema.Attribute.String;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface NavbarFeaturedCard extends Struct.ComponentSchema {
  collectionName: 'components_navbar_featured_cards';
  info: {
    displayName: 'featured-card';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    icon: Schema.Attribute.String;
    linear: Schema.Attribute.String;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface NavbarMenu extends Struct.ComponentSchema {
  collectionName: 'components_navbar_menus';
  info: {
    displayName: 'navItem';
  };
  attributes: {
    dropdownItem: Schema.Attribute.Component<'navbar.dropdown-item', true>;
    featureCard: Schema.Attribute.Component<'navbar.featured-card', false>;
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about-page.features': AboutPageFeatures;
      'about-page.heads-card': AboutPageHeadsCard;
      'about-page.intro': AboutPageIntro;
      'about-page.leadership': AboutPageLeadership;
      'career.features': CareerFeatures;
      'career.jobs': CareerJobs;
      'career.openings': CareerOpenings;
      'career.qualifications': CareerQualifications;
      'career.why-us': CareerWhyUs;
      'contact.contact-form': ContactContactForm;
      'contact.info': ContactInfo;
      'diagonal.capabilities': DiagonalCapabilities;
      'elements.card': ElementsCard;
      'elements.cat-section': ElementsCatSection;
      'elements.data-card': ElementsDataCard;
      'elements.end-part': ElementsEndPart;
      'elements.link': ElementsLink;
      'elements.logo': ElementsLogo;
      'elements.mission-card': ElementsMissionCard;
      'elements.philosophy-card': ElementsPhilosophyCard;
      'elements.retro-grid': ElementsRetroGrid;
      'elements.who-we-are-card': ElementsWhoWeAreCard;
      'footer.bottom-link': FooterBottomLink;
      'footer.footer-dropdown-item': FooterFooterDropdownItem;
      'footer.footer-nav-item': FooterFooterNavItem;
      'footer.social-link': FooterSocialLink;
      'global.footer': GlobalFooter;
      'global.navbar': GlobalNavbar;
      'homepage.data-section': HomepageDataSection;
      'homepage.hero-section': HomepageHeroSection;
      'homepage.mission-section': HomepageMissionSection;
      'homepage.philosophy': HomepagePhilosophy;
      'homepage.retro-grid-section': HomepageRetroGridSection;
      'homepage.who-we-are-section': HomepageWhoWeAreSection;
      'homepage.why-join': HomepageWhyJoin;
      'horizontal.explore-diagonals': HorizontalExploreDiagonals;
      'horizontal.key-points': HorizontalKeyPoints;
      'industry.use-case-card': IndustryUseCaseCard;
      'industry.value-pool-card': IndustryValuePoolCard;
      'navbar.dropdown-item': NavbarDropdownItem;
      'navbar.featured-card': NavbarFeaturedCard;
      'navbar.menu': NavbarMenu;
    }
  }
}
