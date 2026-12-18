import { paisaToRupeeInput, rupeesToPaisa } from "@/lib/money";

import type {
  ItemFormInput,
  ModifierGroupFormInput,
} from "../schemas/item.schema";
import type { MenuItem } from "../types";

/** Blank values for the "new item" form, and for each "Add group" / "Add option" click. */
export const EMPTY_OPTION = { name: "", priceDelta: "0" };

export const EMPTY_GROUP: ModifierGroupFormInput = {
  name: "",
  required: false,
  minSelect: 0,
  maxSelect: 1,
  options: [EMPTY_OPTION],
};

export const EMPTY_ITEM_FORM: ItemFormInput = {
  name: "",
  description: "",
  price: "",
  isAvailable: true,
  image: null,
  modifierGroups: [],
};

/**
 * FORM -> API BODY (one direction).
 * Rupee text becomes paisa, "" becomes "left out", and NO ids are sent:
 * the server replaces all groups and gives them fresh ids on every save.
 */
export function toItemBody(form: ItemFormInput) {
  return {
    name: form.name,
    description: form.description === "" ? undefined : form.description,
    price: rupeesToPaisa(form.price),
    isAvailable: form.isAvailable,
    imageUrl: form.image?.url,
    imagePublicId: form.image?.publicId,
    // Always the COMPLETE list: [] means "no groups" and clears them on the server.
    modifierGroups: form.modifierGroups.map((group) => ({
      name: group.name,
      required: group.required,
      minSelect: group.minSelect,
      maxSelect: group.maxSelect,
      options: group.options.map((option) => ({
        name: option.name,
        priceDelta: rupeesToPaisa(option.priceDelta),
      })),
    })),
  };
}

export type ItemBody = ReturnType<typeof toItemBody>;

/** API ITEM -> FORM VALUES (the other direction), to fill the edit form. */
export function toItemFormValues(item: MenuItem): ItemFormInput {
  return {
    name: item.name,
    description: item.description ?? "",
    price: paisaToRupeeInput(item.price),
    isAvailable: item.isAvailable,
    image:
      item.imageUrl && item.imagePublicId
        ? { url: item.imageUrl, publicId: item.imagePublicId }
        : null,
    modifierGroups: (item.modifierGroups ?? []).map((group) => ({
      name: group.name,
      required: group.required,
      minSelect: group.minSelect,
      maxSelect: group.maxSelect,
      options: group.options.map((option) => ({
        name: option.name,
        priceDelta: paisaToRupeeInput(option.priceDelta),
      })),
    })),
  };
}
