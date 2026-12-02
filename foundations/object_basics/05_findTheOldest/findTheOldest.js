const findTheOldest = function(peopleArr) {
  const currentYear = new Date().getFullYear();
  const peopleByAge = peopleArr.sort((p1, p2) => {
    // Use currentYear in the case that the person is still living
    let p2Age = (p2.yearOfDeath || currentYear) - p2.yearOfBirth;
    let p1Age = (p1.yearOfDeath || currentYear) - p1.yearOfBirth;
    return p1Age - p2Age;
  });

  const oldestPerson = peopleByAge.at(-1);
  return oldestPerson;
};

// Do not edit below this line
module.exports = findTheOldest;
