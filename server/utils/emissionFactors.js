
const EMISSION_FACTORS = {
  electricity: 0.82, 
  transportation: 0.21, 
  fuel: 2.31, 
  diet: {
    vegan: 50,
    vegetarian: 85, 
    moderate: 120, 
    high: 170, 
  },
};

module.exports = { EMISSION_FACTORS };
