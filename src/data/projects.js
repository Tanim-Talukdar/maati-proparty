
const R2_BASE =
  "https://pub-25dc211990ff42e79dea4440743c2be6.r2.dev";

function getImageUrl(folder, number) {
  return `${R2_BASE}/Maati%20Buildings/${encodeURIComponent(folder)}/${number}.webp`;
}

function createProject({
  folder,
  slug,
  name,
  imageCount,
  coverImageNumber = 1,
  location,
  description,
  status,
  category,
  size,
}) {
  const gallery = Array.from(
    { length: imageCount },
    (_, index) => getImageUrl(folder, index + 1)
  );

  return {
    id: slug,
    slug,
    name,
    location,
    description,
    status,
    category,
    size,
    coverImage: getImageUrl(folder, coverImageNumber),
    gallery,
  };
}

const projects = [
  createProject({
    folder: "Belaneel",
    slug: "belaneel",
    name: "Belaneel",
    imageCount: 9,
    coverImageNumber: 3,
    location: "Add actual location",
    description: "Add the Belaneel project description.",
    status: "Completed",
    category: "Residential",
    size: "Add apartment sizes",
  }),

  createProject({
    folder: "Signorina",
    slug: "signorina",
    name: "Signorina",
    imageCount: 11,
    coverImageNumber: 8,
    location: "Add actual location",
    description: "Add the Signorina project description.",
    status: "Completed",
    category: "Residential",
    size: "Add apartment sizes",
  }),

  createProject({
    folder: "Azalea",
    slug: "azalea",
    name: "Azalea",
    imageCount: 3,
    coverImageNumber: 3,
    location: "Add actual location",
    description: "Add the Azalea project description.",
    status: "Completed",
    category: "Residential",
    size: "Add apartment sizes",
  }),

  createProject({
    folder: "Galeate",
    slug: "galeate",
    name: "Galeate",
    imageCount: 3,
    coverImageNumber: 2,
    location: "Add actual location",
    description: "Add the Galeate project description.",
    status: "Completed",
    category: "Residential",
    size: "Add apartment sizes",
  }),

  createProject({
    folder: "Moorchona",
    slug: "moorchona",
    name: "Moorchona",
    imageCount: 3,
    coverImageNumber: 3,
    location: "Add actual location",
    description: "Add the Moorchona project description.",
    status: "Completed",
    category: "Residential",
    size: "Add apartment sizes",
  }),

  createProject({
    folder: "Siddiqui Lodge",
    slug: "siddiqui-lodge",
    name: "Siddiqui Lodge",
    imageCount: 3,
    coverImageNumber: 2,
    location: "Add actual location",
    description: "Add the Siddiqui Lodge project description.",
    status: "Completed",
    category: "Residential",
    size: "Add apartment sizes",
  }),
];

export default projects;
