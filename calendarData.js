// amazigh calendar data object
// exporting -> other js file can access it
export const calendar = {
  seasons: [
    {
      // winter
      name: "ⵜⴰⴳⵔⵙⵜ (Tagrest)",
      color: "#5B62DE",
      description: "The winter season which begins on November 16",
      months: [
        {
          name: "Nwambir",
          description:
            "ⵏⵡⴰⵎⴱⵉⵔ (November) — The beginning of the winter agricultural season. Farmers prepare the soil, sow cereals, and benefit from the first rains.",
        }, // november
        {
          name: "Dujembir",
          description:
            "ⴷⵓⵊⴻⵎⴱⵉⵔ (December) — A cold and rainy period. Winter crops continue growing, while farmers monitor rainfall and protect their fields.",
        }, // december
        {
          // january
          name: "Yennayer",
          description:
            "ⵢⴻⵏⵏⴰⵢⴻⵔ (January) — The Amazigh New Year, traditionally celebrated on January 12 (Algeria) or the 14 (Morocco). A time associated with renewal, agricultural abundance, and hopes for a prosperous harvest.",
        },
      ],
    },
    {
      // spring
      name: "ⵜⴰⴼⵙⵓⵜ (Tafsut)",
      color: "#54BA57",
      description: "The spring season which begins on February 15",
      months: [
        {
          name: "Yebrayer",
          description:
            "ⵢⴻⴱⵔⴰⵢⴻⵔ (February) — Spring approaches. Crops develop, fruit trees begin flowering, and farmers prepare their fields for the coming growing season.",
        }, // february
        {
          name: "Mares",
          description:
            "ⵎⴰⵔⴻⵙ (March) — A period of active agricultural growth. Farmers tend to cereal fields, orchards, and vegetable crops.",
        }, // march
        {
          name: "Yebrir",
          description:
            "ⵢⴻⴱⵔⵉⵔ (April) — Spring reaches its height. Vegetation flourishes, flowering continues, and agricultural activities become increasingly important.",
        }, // april
      ],
    },
    {
      // summer
      name: "ⴰⵏⴱⴷⵓ (Anebdu) / ⵉⵡⵉⵍⴻⵏ (Iwilen)",
      color: "#F2E96B",
      description:
        "Summer begins on May 16. A hot and dry season associated with crop harvesting, grain storage, and the ripening of summer fruits.",
      months: [
        {
          name: "May",
          description:
            "ⵎⴰⵢ (May) — Cereal crops mature and harvesting preparations begin. Farmers monitor the ripening of grains and tend to summer crops.",
        }, // may
        {
          name: "Yunyu",
          description:
            "ⵢⵓⵏⵢⵓ (June) — The cereal harvest takes place in many regions. Grain is collected, dried, and stored for the coming year.",
        }, // june
        {
          name: "Yulyuz",
          description:
            "ⵢⵓⵍⵢⵓⵣ (July) — A hot and dry period. Farmers focus on irrigation, harvesting summer produce, and preparing for the autumn agricultural cycle.",
        }, // july
      ],
    },
    {
      // autumn / fall
      name: "ⴰⵎⵡⴰⵍ (Amwal)", // also spelled ⴰⵎⵡⴰⵏ (Amwan)
      color: "#f87e0d",
      description:
        "Autumn begins on August 16. A transitional season associated with the end of summer, preparation of agricultural land, and the return of autumn rains.",
      months: [
        {
          name: "ɣuct",
          description:
            "ⵖⵓⵛⵜ (August) — The summer heat begins to ease. Farmers prepare the soil, collect late summer produce, and anticipate the first autumn rains.",
        }, // august
        {
          name: "cutembir",
          description:
            "ⵛⵓⵜⴻⵎⴱⵉⵔ (September) — The agricultural cycle begins anew. Soil preparation and cereal sowing take place as rainfall returns.",
        }, // september
        {
          name: "ktuber",
          description:
            "ⴽⵜⵓⴱⴻⵔ (October) — Autumn rains support the beginning of the new growing season. Farmers continue sowing cereals and preparing fields for winter.",
        }, // october
      ],
    },
  ],
};

// leaving the descriptions in English for now until I add language toggle option

// ⵜⴰⵡⴰⵢⵢⵓⵔⵜ ⵏ ⵉⵎⴰⵣⵉⵖⴻⵏ (Tawayyurt n Imaziɣen) تقويم أمازيغي -> Amazigh Calendar
