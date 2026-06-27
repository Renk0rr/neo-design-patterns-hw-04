import { AppConfigService } from "./AppConfigService";

const config1 = AppConfigService.getInstance();
const config2 = AppConfigService.getInstance();

console.log(`Company 1: ${config1.companyName}`);
console.log(`Company 2: ${config2.companyName}`);

console.log(`Are both instances the same? ${config1 === config2}`);
