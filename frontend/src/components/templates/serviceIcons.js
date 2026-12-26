import {
  PiAmbulanceDuotone, PiBabyDuotone, PiBankDuotone, PiBedDuotone,
  PiBoneDuotone, PiBowlFoodDuotone, PiBrainDuotone, PiBrowsersDuotone,
  PiBuildingOfficeDuotone, PiCakeDuotone, PiChartBarDuotone,
  PiChefHatDuotone, PiCloudDuotone, PiCoffeeDuotone, PiConfettiDuotone,
  PiCookingPotDuotone, PiDeviceMobileDuotone, PiEyeDuotone, PiFireDuotone,
  PiFirstAidDuotone, PiFishDuotone, PiGraduationCapDuotone,
  PiHamburgerDuotone, PiHandshakeDuotone, PiHeadsetDuotone,
  PiHeartbeatDuotone, PiHouseLineDuotone, PiKeyDuotone, PiLeafDuotone,
  PiMegaphoneDuotone, PiMicroscopeDuotone, PiMotorcycleDuotone,
  PiPaintRollerDuotone, PiPaletteDuotone, PiPersonSimpleRunDuotone,
  PiPillDuotone, PiPizzaDuotone, PiRobotDuotone, PiScalesDuotone,
  PiShieldCheckDuotone, PiShoppingCartDuotone, PiSyringeDuotone, PiTagDuotone,
  PiToothDuotone, PiWineDuotone
} from "react-icons/pi";

// Words in the name of a service and the icon that fits them. The first match
// wins; without a match the icons of the industry theme are used.
const byLayout = {
  medical: [
    [/emergency|trauma|ambulance|icu|critical/i, PiAmbulanceDuotone],
    [/cardio|heart/i, PiHeartbeatDuotone],
    [/diagnos|imaging|scan|mri|x-?ray|lab|test|patholog/i, PiMicroscopeDuotone],
    [/mother|child|matern|pa?ediatr|pregnan|newborn|baby/i, PiBabyDuotone],
    [/ortho|bone|joint|spine/i, PiBoneDuotone],
    [/dent|tooth|teeth|oral/i, PiToothDuotone],
    [/eye|ophthal|vision/i, PiEyeDuotone],
    [/neuro|brain|mental|psych/i, PiBrainDuotone],
    [/pharma|medicine/i, PiPillDuotone],
    [/vaccin|immuni|injection/i, PiSyringeDuotone],
    [/physio|rehab|sport/i, PiPersonSimpleRunDuotone],
    [/prevent|check-?up|insur|wellness/i, PiShieldCheckDuotone],
    [/ward|room|stay|inpatient/i, PiBedDuotone],
    [/surg|operat/i, PiFirstAidDuotone]
  ],
  technology: [
    [/mobile|android|ios|\bapps?\b(?!lication)/i, PiDeviceMobileDuotone],
    [/web|site|portal|application/i, PiBrowsersDuotone],
    [/cloud|devops|hosting|server/i, PiCloudDuotone],
    [/\bai\b|machine|automat|bot/i, PiRobotDuotone],
    [/data|analytic|dashboard|report/i, PiChartBarDuotone],
    [/design|ui|ux|brand/i, PiPaletteDuotone],
    [/secur|cyber|audit/i, PiShieldCheckDuotone],
    [/support|maintenance|help/i, PiHeadsetDuotone],
    [/market|seo|social/i, PiMegaphoneDuotone],
    [/commerce|shop|store/i, PiShoppingCartDuotone],
    [/train|course|consult/i, PiGraduationCapDuotone]
  ],
  property: [
    [/buy|home|villa|house/i, PiHouseLineDuotone],
    [/sell|sale|resale/i, PiTagDuotone],
    [/rent|leas|tenant/i, PiKeyDuotone],
    [/legal|document|registr/i, PiScalesDuotone],
    [/loan|mortgage|financ|invest/i, PiBankDuotone],
    [/commerc|office|retail/i, PiBuildingOfficeDuotone],
    [/interior|renovat|design/i, PiPaintRollerDuotone],
    [/manage|consult|advis/i, PiHandshakeDuotone]
  ],
  food: [
    [/cater|party|event|wedding/i, PiConfettiDuotone],
    [/deliver|take ?away|parcel/i, PiMotorcycleDuotone],
    [/tandoor|grill|kebab|barbe|bbq|tikka/i, PiFireDuotone],
    [/fish|sea ?food|prawn|crab/i, PiFishDuotone],
    [/coffee|tea|chai|breakfast/i, PiCoffeeDuotone],
    [/pizza/i, PiPizzaDuotone],
    [/burger|sandwich/i, PiHamburgerDuotone],
    [/dessert|cake|sweet|baker/i, PiCakeDuotone],
    [/drink|bar|wine|juice|cocktail/i, PiWineDuotone],
    [/veg|salad|thali|vegan/i, PiLeafDuotone],
    [/biryani|rice|noodle|bowl/i, PiBowlFoodDuotone],
    [/chef|special/i, PiChefHatDuotone],
    [/curry|chicken|mutton|masala|soup/i, PiCookingPotDuotone]
  ]
};

const findServiceIcon = (layout, name = "") =>
  byLayout[layout]?.find(([words]) => words.test(name))?.[1];

export default findServiceIcon;
