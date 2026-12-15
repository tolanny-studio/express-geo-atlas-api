import type Destination from "../interfaces/destination.interface.js";

// const data =
export default (
  data: Destination[],
  param: string,
  destinationKey: keyof Destination,
) => {
  return data.filter((item) => {
    const destinationValue = item[destinationKey];

    if (typeof destinationValue === "string")
      return destinationValue.toLowerCase() === param.toLowerCase();

    if (typeof destinationValue === "boolean")
      return String(destinationValue).toLowerCase() === param.toLowerCase();

    return false;
  });
};
