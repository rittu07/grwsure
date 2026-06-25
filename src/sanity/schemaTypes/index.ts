import { type SchemaTypeDefinition } from "sanity";
import { programType } from "./program";
import { eventType } from "./event";
import { postType } from "./post";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [programType, eventType, postType],
};
