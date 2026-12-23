import { prisma } from "./prisma";
import {
  siteConfig as defaultConfig,
  stats as defaultStats,
  skills as defaultSkills,
  experience as defaultExperience,
  education as defaultEducation,
} from "./data";

export const DEFAULT_SITE_DATA = {
  siteConfig: defaultConfig,
  stats: defaultStats,
  skills: defaultSkills,
  experience: defaultExperience,
  education: defaultEducation,
};

export function mergeSiteData(stored) {
  const d = stored || {};
  return {
    siteConfig: { ...defaultConfig, ...(d.siteConfig || {}) },
    stats: d.stats || defaultStats,
    skills: d.skills || defaultSkills,
    experience: d.experience || defaultExperience,
    education: d.education || defaultEducation,
  };
}

export async function getSiteData() {
  try {
    const row = await prisma.siteSetting.findUnique({
      where: { id: "singleton" },
    });
    if (!row) return DEFAULT_SITE_DATA;
    let parsed = {};
    try {
      parsed = JSON.parse(row.data);
    } catch {}
    return mergeSiteData(parsed);
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

export async function saveSiteData(newData) {
  await prisma.siteSetting.upsert({
    where: { id: "singleton" },
    update: { data: JSON.stringify(newData) },
    create: { id: "singleton", data: JSON.stringify(newData) },
  });
}
