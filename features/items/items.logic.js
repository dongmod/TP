import { items } from "./items.data";

export function getItemById(id) {
  return items.find(item => item.id === id);
}
