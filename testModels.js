
import User from "./models/User.js";
import BusinessProfile from "./models/BusinessProfile.js";
import Template from "./models/Template.js";
import IndustryTheme from "./models/IndustryTheme.js";
import OrderPayment from "./models/OrderPayment.js";

console.log("All database models loaded successfully!");

console.log("User:", User.modelName);
console.log("BusinessProfile:", BusinessProfile.modelName);
console.log("Template:", Template.modelName);
console.log("IndustryTheme:", IndustryTheme.modelName);
console.log("OrderPayment:", OrderPayment.modelName);
