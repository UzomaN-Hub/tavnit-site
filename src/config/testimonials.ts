/**
 * Client testimonials, supplied by Uzoma. The words are the clients' own: do not edit or shorten them.
 * `highlight` must be a sentence taken word for word from `text`; it is shown larger in the card.
 */
export type Testimonial = {
  company: string;
  text: string;
  highlight: string;
};

export const testimonials: readonly Testimonial[] = [
  {
    company: 'Eva Enterprises',
    text: 'Tavnit Technologies has played a key role in bringing Eva Enterprises into the digital space. They designed and built our business website, giving us a credible online presence that represents the company well. They then went further, developing the inventory and management systems that support our operations. What we value most is that one team understood both sides of the business: how we present ourselves to customers and how we work behind the scenes. We are extremely satisfied with the result, and we recommend Tavnit to any business that is serious about going digital.',
    highlight:
      'What we value most is that one team understood both sides of the business: how we present ourselves to customers and how we work behind the scenes.',
  },
  {
    company: 'Jenga Tech',
    text: 'Jenga Tech has partnered with Tavnit Technologies on numerous startup projects, and they have delivered. Startup work is demanding. Priorities shift, and ideas have to become working products. In that environment, you need a technology partner you can depend on, and Tavnit has been exactly that for us. We are extremely satisfied with what we have accomplished together, and we would recommend them to any founder looking for a capable and committed technical team.',
    highlight:
      'In that environment, you need a technology partner you can depend on, and Tavnit has been exactly that for us.',
  },
  {
    company: 'Makasini',
    text: 'We came away from working with Tavnit Technologies with much more than a website. Alongside a professional site, they built a system that helps us attract new clients and maintain strong relationships with the ones we already have. We have high standards for how systems are designed, and Tavnit met them. The two work together to support how we find and keep clients. We are extremely satisfied with the outcome and would confidently recommend their team.',
    highlight: 'We came away from working with Tavnit Technologies with much more than a website.',
  },
];
