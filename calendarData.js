// amazigh calendar data object
// exporting -> other js file can access it
export const calendar = {
  seasons: [
    {
      // winter
      name: "ⵜⴰⴳⵔⵙⵜ (Tagrest)",
      color: "#5B62DE",
      description: "Winter begins on November 16",
      months: [
        { name: "Nwambir", description: "Description of Nwambir." }, // november
        { name: "Dujembir", description: "Description of Dujembir." }, // december
        {
          // january
          name: "Yennayer",
          description:
            "The first day of the year which corresponds to the Gregorian January 14",
        },
      ],
    },
    {
      // spring
      name: "ⵜⴰⴼⵙⵓⵜ (Tafsut)",
      color: "#54BA57",
      description: "Spring begins on February 15",
      months: [
        { name: "Yebrayer", description: "Description of Yebrayer." }, // february
        { name: "Mares", description: "Description of Mares." }, // march
        { name: "Yebrir", description: "Description of Yebrir." }, // april
      ],
    },
    {
      // summer
      name: "ⴰⵏⴱⴷⵓ (Anebdu)",
      color: "#F2E96B",
      description: "Description of the summer season.",
      months: [
        { name: "May", description: "Description of May." }, // may
        { name: "Yunyu", description: "Description of Yunyu." }, // june
        { name: "Yulyuz", description: "Description of Yulyuz." }, // july
      ],
    },
    {
      // autumn / fall
      name: "ⴰⵎⵡⴰⵍ (Amwal)", // also spelled ⴰⵎⵡⴰⵏ (Amwan)
      color: "#e6761c",
      description: "Description of the autumn season.",
      months: [
        { name: "ɣuct", description: "Description of ɣuct." }, // august
        { name: "cutembir", description: "Description of cutembir." }, // september
        { name: "ktuber", description: "Description of ktuber." }, // october
      ],
    },
  ],
};

// leaving the descriptions in English for now until I add a navbar with language toggle option
