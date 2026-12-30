const originalData = [
  {
    tasktitle: "home",
    date: "24/12/2026",
    time: "16:30",
    statos: true,
    location: "do homework",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "sport",
    date: "29/11/2026",
    time: "12:00",
    statos: false,
    location: "basketball club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "study english",
    date: "14/10/2026",
    time: "11:00",
    statos: true,
    location: "math club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "study english",
    date: "14/9/2026",
    time: "17:00",
    statos: false,
    location: "english club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "see moves",
    date: "14/8/2026",
    time: "16:00",
    statos: true,
    location: "biology club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "study english",
    date: "14/7/2026",
    time: "14:00",
    statos: false,
    location: "english club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "learn cook",
    date: "14/6/2026",
    time: "13:00",
    statos: true,
    location: "cook club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "play games",
    date: "14/5/2026",
    time: "19:00",
    statos: false,
    location: "arabic club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "study hebro",
    date: "14/4/2026",
    time: "18:00",
    statos: true,
    location: "karata",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "volyball",
    date: "14/3/2026",
    time: "18:00",
    statos: false,
    location: "fotball club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "study english",
    date: "14/2/2026",
    time: "01:00",
    statos: true,
    location: "art club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "basketball",
    date: "25/12/2026",
    time: "19:00",
    statos: false,
    location: "arabic club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "study biology",
    date: "14/10/2026",
    time: "20:00",
    statos: true,
    location: "hebro",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "study math",
    date: "14/1/2027",
    time: "15:00",
    statos: false,
    location: "art club",
    image:
      "https://fossbytes.com/wp-content/uploads/2024/10/Google-tasks-logo.png",
  },
  {
    tasktitle: "study math",
    date: "12/1/2027",
    time: "15:00",
    statos: true,
    location: "art club",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3w5mOdtmlejbFRO-uQJ72-Kot_TvR_ZGBrR8G9I4xag&s=10",
  },
  {
    tasktitle: "play bourd games",
    date: "12/1/2027",
    time: "15:00",
    statos: false,
    location: "karaka",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3w5mOdtmlejbFRO-uQJ72-Kot_TvR_ZGBrR8G9I4xag&s=10",
  },
  {
    tasktitle: "play bourd games",
    date: "12/1/2027",
    time: "15:00",
    statos: true,
    location: "karaka",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3w5mOdtmlejbFRO-uQJ72-Kot_TvR_ZGBrR8G9I4xag&s=10",
  },
];

export type Task = {
  id: string;
  tasktitle: string;
  location: string;
  date: string;
  time: string;
  statos: boolean;
  image: string;
};

export const data: Task[] = originalData.map((item, index) => ({
  ...item,
  id: `task-${index + 1}`,
}));
