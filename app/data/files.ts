import { IFolder } from "@/app/type";

export const treeFolder: IFolder = {
  id: 1,
  name: "Parent A",
  children: [
    {
      name: "Parent B",
      id: 2,
      children: [],
    },
    {
      name: "Parent C",
      id: 3,
      children: [
        {
          id: 4,
          name: "Parent CA",
          children: [],
        },
        {
          name: "Parent CB",
          id: 5,
          children: [],
        },
      ],
    },
    {
      name: "Parent D",
      id: 6,
      children: [
        {
          id: 7,
          name: "Parent DA",
          children: [],
        },
        {
          name: "Parent DB",
          id: 8,
          children: [
            {
              name: "Parent DBA",
              id: 9,
              children: [
                {
                  id: 10,
                  name: "Parent DBAA",
                  children: [],
                },
                {
                  name: "Parent DBAB",
                  id: 11,
                  children: [],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
