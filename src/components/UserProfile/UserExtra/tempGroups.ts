export interface TeamGroupData {
  name: string;
  members: string[]
  messages: string[]
}
const data: TeamGroupData[] = [
  {
    name: "Team name",
    members: [
      "./mockup/img/user-1.png",
      "./mockup/img/user-2.png",
      "./mockup/img/user-3.png",
      "./mockup/img/user-4.png",
      "./mockup/img/user-1.png",
      "./mockup/img/user-2.png",
      "./mockup/img/user-3.png",
      "./mockup/img/user-4.png",
    ],
    messages: Array.from({length: 10})
  },
  {
    name: "Team name 2",
    members: [
      "./mockup/img/user-1.png",
      "./mockup/img/user-2.png",
      "./mockup/img/user-3.png",
      "./mockup/img/user-4.png",
      "./mockup/img/user-1.png",
      "./mockup/img/user-2.png",
      "./mockup/img/user-3.png",
      "./mockup/img/user-4.png",
      "./mockup/img/user-4.png",
      "./mockup/img/user-1.png",
      "./mockup/img/user-2.png",
    ],
    messages: Array.from({length: 10})
  }
];

export default data;