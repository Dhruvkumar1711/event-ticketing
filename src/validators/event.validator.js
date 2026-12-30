const isValidEventName = (name) => {
  return typeof name === "string" && name.trim() !== "";
};

const isPositiveInteger = (value) => {
  return Number.isInteger(value) && value > 0;
};

export { isValidEventName, isPositiveInteger };
