import type { StructureResolver } from 'sanity/structure'

// Custom sidebar structure to showcase HappyMinds dynamic content collections
export const structure: StructureResolver = (S) =>
  S.list()
    .title('HappyMinds Portal Content')
    .items([
      S.documentTypeListItem('program').title('Programs'),
      S.documentTypeListItem('event').title('Events'),
      S.documentTypeListItem('post').title('Blog Posts'),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() && !['program', 'event', 'post'].includes(item.getId()!),
      ),
    ])
