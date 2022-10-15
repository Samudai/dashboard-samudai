

export const gcaluser = () => {
  const host = encodeURIComponent(window.location.origin + '/gcaluser');
  return `https://accounts.google.com/o/oauth2/auth?access_type=offline&client_id=806960423055-fqdsakddnf76e1rujdunaqsgdkbk4eb6.apps.googleusercontent.com&redirect_uri=${host}&response_type=code&scope=https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcalendar+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcalendar.events+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcalendar.events.readonly+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcalendar.readonly+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email&state=state-token`
}
export const gcaldao = () => {
  const host = encodeURIComponent(window.location.origin + '/gcaldao');
  return `https://accounts.google.com/o/oauth2/auth?access_type=offline&client_id=806960423055-fqdsakddnf76e1rujdunaqsgdkbk4eb6.apps.googleusercontent.com&redirect_uri=${host}&response_type=code&scope=https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcalendar+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcalendar.events+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcalendar.events.readonly+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcalendar.readonly+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email&state=state-token`
}