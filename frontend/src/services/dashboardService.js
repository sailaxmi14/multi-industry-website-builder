import { refreshResources, updateResource } from "../hooks/useResource";
import api from "./api";

// The API's own message when there is one, otherwise the given text
const send = async (request, fallback) => {
  try {
    const { data } = await request;

    return data;
  } catch (error) {
    const { errors, message } = error.response?.data || {};

    throw new Error(errors?.[0]?.message || message || fallback, {
      cause: error
    });
  }
};

// Websites

const changeWebsite = (id, change) =>
  updateResource("/website", (data) => ({
    ...data,
    websites: data.websites.flatMap((website) =>
      website.id === id ? change(website) : [website]
    )
  }));

export const setWebsiteVisibility = async (id, isPublished) => {
  await send(
    api.patch(`/website/${id}/visibility`, { isPublished }),
    "The website could not be changed."
  );
  changeWebsite(id, (website) => [{ ...website, isPublished }]);
};

// Saves the client's own look. An empty design brings the industry's look back.
export const saveDesign = async (id, design) => {
  const { website } = await send(
    api.put(`/website/${id}`, { design }),
    "Your theme could not be saved. Please try again."
  );
  const saved = website?.design || design;

  changeWebsite(id, (current) => [{ ...current, design: saved }]);

  return saved;
};

export const deleteWebsite = async (id) => {
  await send(api.delete(`/website/${id}`), "The website was not deleted.");
  changeWebsite(id, () => []);
  refreshResources("/orders");
};

// Account

export const saveProfile = async (name) => {
  const { user } = await send(
    api.patch("/auth/profile", { name }),
    "Your name could not be saved."
  );

  updateResource("/auth/profile", (data) => ({ ...data, user }));

  return user;
};

export const changePassword = async (currentPassword, newPassword) => {
  const result = await send(
    api.put("/auth/password", { currentPassword, newPassword }),
    "Your password could not be changed."
  );

  if (result.token) localStorage.setItem("token", result.token);

  return result;
};
