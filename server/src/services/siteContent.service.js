const prisma = require("../config/prisma");
const { defaultSiteContent } = require("../constants/siteContent");

const CONTENT_ID = 1;

const mergeContent = (data = {}) => ({
  ...defaultSiteContent,
  ...data,
  socials: {
    ...defaultSiteContent.socials,
    ...(data.socials || {}),
  },
  highlights: Array.isArray(data.highlights)
    ? data.highlights
    : defaultSiteContent.highlights,
  skillsByCategory: Array.isArray(data.skillsByCategory)
    ? data.skillsByCategory
    : defaultSiteContent.skillsByCategory,
  experience: Array.isArray(data.experience)
    ? data.experience
    : defaultSiteContent.experience,
  blogs: Array.isArray(data.blogs) ? data.blogs : defaultSiteContent.blogs,
});

const getSiteContent = async () => {
  const existing = await prisma.siteContent.findUnique({
    where: { id: CONTENT_ID },
  });

  if (existing) {
    return mergeContent(existing.data);
  }

  const created = await prisma.siteContent.create({
    data: {
      id: CONTENT_ID,
      data: defaultSiteContent,
    },
  });

  return mergeContent(created.data);
};

const updateSiteContent = async (payload) => {
  const next = mergeContent(payload);

  const saved = await prisma.siteContent.upsert({
    where: { id: CONTENT_ID },
    update: { data: next },
    create: {
      id: CONTENT_ID,
      data: next,
    },
  });

  return mergeContent(saved.data);
};

const resetSiteContent = async () => {
  return updateSiteContent(defaultSiteContent);
};

module.exports = {
  getSiteContent,
  updateSiteContent,
  resetSiteContent,
  defaultSiteContent,
};
