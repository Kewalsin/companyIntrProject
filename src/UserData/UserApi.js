import { USERS } from './data';

export const fetchUsers = async (page = 1, perPage = 6) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = (page - 1) * perPage;
      const data = USERS.data.slice(start, start + perPage);

      resolve({
        page,
        per_page: perPage,
        total: USERS.data.length,
        total_pages: Math.ceil(USERS.data.length / perPage),
        data,
      });
    }, 300);
  });
};
