function parseText(text) {
  const data = {};

  // Helper function to extract a value given a regex with a capturing group
  const extractValue = (regex) => {
    const match = text.match(regex);
    if (match && match[1]) {
      return match[1].trim();
    }
    return null;
  };

  // Define regexes for various fields
  const patterns = {
    firstName: /(first name|given name)[:\s]+(\w+)/i,
    lastName: /(last name|surname|family name)[:\s]+(\w+)/i,
    email: /([\w\.-]+@[\w\.-]+\.\w+)/,
    address: /(address)[:\s]+(.*)/i,
    city: /(city)[:\s]+(\w+)/i,
    dob: /(date of birth|dob)[:\s]+([\d\/.-]+)/i,
    fullName: /(name)[:\s]+([a-z\s]+)/i,
  };

  // Extract data using patterns
  data.firstName = extractValue(patterns.firstName);
  data.lastName = extractValue(patterns.lastName);
  data.email = extractValue(patterns.email);
  data.address = extractValue(patterns.address);
  data.city = extractValue(patterns.city);
  data.dob = extractValue(patterns.dob);

  // If first and last name are not found, try to parse a full name
  if (!data.firstName && !data.lastName) {
    const fullName = extractValue(patterns.fullName);
    if (fullName) {
      const nameParts = fullName.split(' ');
      data.firstName = nameParts[0];
      data.lastName = nameParts.slice(1).join(' ');
    }
  }

  // Remove null or empty entries
  for (const key in data) {
    if (data[key] === null || data[key] === '') {
      delete data[key];
    }
  }

  return data;
}
