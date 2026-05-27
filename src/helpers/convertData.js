function convertData(data, type) {
  return data[type.toLowerCase().replace(" ", "_")].map((item) => ({
    date: item[0],
    [type]: item[1],
  }));
}

export default convertData;
