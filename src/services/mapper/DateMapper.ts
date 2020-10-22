export const mapToDate = (dateTime: Date) => {
  //TODO mapper for literal presentation of date -> Today/Tomorrow/Yesterday
  const day = addLeadingZero(dateTime.getDate());
  const month = addLeadingZero(dateTime.getMonth() + 1);

  return day + "/" + month + "/" + dateTime.getFullYear();
};

export const mapToTime = (dateTime: Date) => {
  const hour = addLeadingZero(dateTime.getHours());
  const minutes = addLeadingZero(dateTime.getMinutes());
  return hour + ":" + minutes;
};

const addLeadingZero = (number: any) => {
  if (number < 10) {
    number = "0" + number;
  }
  return number;
};
