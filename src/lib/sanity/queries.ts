import { groq } from "next-sanity";

export const menuItemsQuery = groq`
  *[_type == "menuItem" && available != false] | order(category asc, name asc) {
    _id,
    name,
    description,
    price,
    category,
    spicy,
    vegetarian,
    popular,
    glutenFree,
    image {
      asset->{
        _id,
        url
      }
    },
    imageAlt,
    slug
  }
`;
