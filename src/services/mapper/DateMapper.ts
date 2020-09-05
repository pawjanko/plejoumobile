export const mapToDate = (dateTime: Date) => {
  return (
    dateTime.getDate() +
    "/" +
    dateTime.getMonth() +
    "/" +
    dateTime.getFullYear()
  );
};

export const mapToTime = (dateTime: Date) => {
  return dateTime.getHours() + ":" + dateTime.getMinutes();
};
