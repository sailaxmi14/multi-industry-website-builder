// Business details typed but not saved yet, one draft per client and website.
// They stay while the client moves around the website. They are held in memory
// only, so refreshing or closing the page clears them.
const drafts = new Map();

export const getDraft = (key) => drafts.get(key);

export const saveDraft = (key, draft) => {
  drafts.set(key, draft);
};

export const clearDraft = (key) => {
  drafts.delete(key);
};
