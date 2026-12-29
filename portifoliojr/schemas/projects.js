export default {
    name: 'projects',
    title: 'Projects',
    type: 'document',
    fields: [
      { name: 'title', title: 'Title', type: 'string' },
      {
        name: 'projects',
        title: 'Projects',
        type: 'array',
        of: [
          {
            title: 'Projects',
            type: 'object',
            fields: [
              {name: 'publicPortfolio', title: 'Exibir no portfólio público', type: 'boolean', initialValue: false},
              {
                name: 'image',
                title: 'Image',
                type: 'image',
              },
              {
                name: 'technologies',
                title: 'Technologies',
                type: 'array',
                of: [
                  {
                    title: 'Technologies',
                    type: 'object',
                    fields: [
                      {
                        name: 'technology',
                        title: 'Technology',
                        type: 'string',
                      },
                    ],
                  },
                ],
              },
              {
                name: 'title',
                title: 'Title',
                type: 'string',
              },
              {
                name: 'description',
                title: 'Description',
                type: 'text',
              },
                {name: 'descriptionEn', title: 'Description (English)', type: 'text'},
                {name: 'descriptionEs', title: 'Descripción (español)', type: 'text'},
                {
                  name: 'url',
                title: 'URL',
                type: 'string',
              },
            ],
          },
        ],
      },
      { name: 'button', title: 'Button', type: 'string' },
      { name: 'url', title: 'URL', type: 'string' },
    ],
  };
