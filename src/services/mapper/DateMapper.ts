export const mapToDate = (dateTime: Date) => {
  //TODO mapper for literal presentation of date -> Today/Tomorrow/Yesterday
  const month = addLeadingZero(dateTime.getMonth());

  return dateTime.getDate() + "/" + month + "/" + dateTime.getFullYear();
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
